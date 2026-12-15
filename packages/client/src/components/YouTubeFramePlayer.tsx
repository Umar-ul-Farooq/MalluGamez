import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<any> | null = null;

function loadYouTubeIframeAPI(): Promise<any> {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevCallback) prevCallback();
      if (window.YT) resolve(window.YT);
      else reject(new Error('YouTube IFrame API failed to initialize'));
    };

    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => reject(new Error('Failed to load YouTube IFrame API script'));
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export interface YouTubeFramePlayerProps {
  videoId: string;
  timestampSeconds: number | null;
  challengeKey: string; // unique per turn / preview load
  guessMaskEnabled?: boolean;
  previewMode?: boolean;
  waitingTitle?: string;
  waitingSubtitle?: string;
  onStatusChange?: (
    status: 'loading' | 'metadata_ready' | 'seeking' | 'paused_ready',
    meta?: { durationSeconds?: number },
  ) => void;
  onEmbedError?: (errorCode: number) => void;
  onVideoMetadata?: (meta: { title?: string; landedSeconds: number; durationSeconds?: number }) => void;
}

export default function YouTubeFramePlayer({
  videoId,
  timestampSeconds,
  challengeKey,
  guessMaskEnabled = true,
  previewMode = false,
  waitingTitle = 'Preparing the mystery scene…',
  waitingSubtitle = 'MalluGamez • Guess the Movie — loading & locking frame silently',
  onStatusChange,
  onEmbedError,
  onVideoMetadata,
}: YouTubeFramePlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const readyRef = useRef(false);
  const metadataSentRef = useRef(false);
  const targetTimestampRef = useRef<number | null>(timestampSeconds);
  const seekSettledRef = useRef(false);

  // Strictly controls container opacity (0 until actual paused video frame is verified!)
  const [frameRevealed, setFrameRevealed] = useState(false);
  const [phaseLabel, setPhaseLabel] = useState<'loading' | 'seeking' | 'pausing' | 'ready' | 'error'>('loading');

  targetTimestampRef.current = timestampSeconds;

  const statusCbRef = useRef(onStatusChange);
  const errorCbRef = useRef(onEmbedError);
  const metaCbRef = useRef(onVideoMetadata);
  statusCbRef.current = onStatusChange;
  errorCbRef.current = onEmbedError;
  metaCbRef.current = onVideoMetadata;

  const seekCleanupRef = useRef<(() => void) | null>(null);

  function disableCaptions(targetPlayer: any) {
    if (!targetPlayer) return;
    try { targetPlayer.setOption?.('captions', 'track', {}); } catch { /* ignore */ }
    try { targetPlayer.setOption?.('cc', 'track', {}); } catch { /* ignore */ }
    try { targetPlayer.unloadModule?.('captions'); } catch { /* ignore */ }
    try { targetPlayer.unloadModule?.('cc'); } catch { /* ignore */ }
  }

  function startSeekToTimestamp(targetSeconds: number) {
    const player = playerRef.current;
    if (!player || !readyRef.current || seekSettledRef.current) return;

    seekCleanupRef.current?.();
    let cancelled = false;
    let seekAttempts = 0;
    let playedAtTargetOnce = false;
    let pauseIssued = false;
    let checkTimer: ReturnType<typeof setTimeout> | null = null;

    setFrameRevealed(false);
    setPhaseLabel('seeking');
    statusCbRef.current?.('seeking');

    try {
      player.mute();
      disableCaptions(player);
      player.loadVideoById({ videoId, startSeconds: targetSeconds });
      disableCaptions(player);
    } catch {
      try {
        player.seekTo(targetSeconds, true);
        player.playVideo();
      } catch {
        // retry in poll
      }
    }

    const pollSeek = () => {
      if (cancelled || seekSettledRef.current) return;
      try {
        const st = player.getPlayerState?.();
        const current = Number(player.getCurrentTime?.() ?? 0);
        const dur = Number(player.getDuration?.() ?? 0);

        if (!pauseIssued) {
          // Step A: Must reach PLAYING (1) near targetSeconds so YouTube decodes an actual frame & clears thumbnail
          if (st === 1) {
            if (Math.abs(current - targetSeconds) > 8 && seekAttempts < 4) {
              seekAttempts += 1;
              player.seekTo(targetSeconds, true);
              checkTimer = setTimeout(pollSeek, 300);
              return;
            }
            if (!playedAtTargetOnce) {
              playedAtTargetOnce = true;
              // Allow 350ms of muted playback so actual video keyframe renders and loading spinner vanishes
              checkTimer = setTimeout(pollSeek, 350);
              return;
            }
            // Step B: Issue pause and wait for PAUSED (2) confirmation BEFORE revealing!
            pauseIssued = true;
            setPhaseLabel('pausing');
            disableCaptions(player);
            player.mute();
            player.pauseVideo();
            checkTimer = setTimeout(pollSeek, 150);
            return;
          }
        } else {
          // Step C: Confirm PAUSED (2) before flipping opacity: 0 -> 1
          if (st === 2) {
            disableCaptions(player);
            const landed = Number(player.getCurrentTime?.() ?? targetSeconds);
            const vData = player.getVideoData?.();
            seekSettledRef.current = true;
            setPhaseLabel('ready');
            setFrameRevealed(true);
            metaCbRef.current?.({
              title: typeof vData?.title === 'string' ? vData.title : undefined,
              landedSeconds: landed,
              durationSeconds: dur > 0 ? Math.round(dur) : undefined,
            });
            statusCbRef.current?.('paused_ready', {
              durationSeconds: dur > 0 ? Math.round(dur) : undefined,
            });
            return;
          }
          // Re-issue pause if still transitioning
          player.mute();
          player.pauseVideo();
        }
      } catch {
        // ignore transient errors while iframe initializes
      }
      checkTimer = setTimeout(pollSeek, 180);
    };

    const hardFallback = setTimeout(() => {
      if (!cancelled && !seekSettledRef.current) {
        // Never reveal if loading/seeking/pausing failed — keep waiting screen & pick another movie
        setFrameRevealed(false);
        setPhaseLabel('error');
        errorCbRef.current?.(-4);
      }
    }, 15000);

    checkTimer = setTimeout(pollSeek, 300);

    seekCleanupRef.current = () => {
      cancelled = true;
      if (checkTimer) clearTimeout(checkTimer);
      clearTimeout(hardFallback);
    };
  }

  useEffect(() => {
    let destroyed = false;
    readyRef.current = false;
    metadataSentRef.current = false;
    seekSettledRef.current = false;
    seekCleanupRef.current?.();
    seekCleanupRef.current = null;

    setFrameRevealed(false);
    setPhaseLabel('loading');
    statusCbRef.current?.('loading');

    let metaPollTimer: ReturnType<typeof setTimeout> | null = null;
    let loadTimeoutTimer: ReturnType<typeof setTimeout> | null = null;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (destroyed || !containerRef.current) return;

        containerRef.current.innerHTML = '';
        const mountDiv = document.createElement('div');
        mountDiv.style.width = '100%';
        mountDiv.style.height = '100%';
        containerRef.current.appendChild(mountDiv);

        loadTimeoutTimer = setTimeout(() => {
          if (!destroyed && !metadataSentRef.current && targetTimestampRef.current === null) {
            setFrameRevealed(false);
            setPhaseLabel('error');
            errorCbRef.current?.(-2);
          }
        }, 12000);

        const finishMetadata = (targetPlayer: any) => {
          if (destroyed || metadataSentRef.current) return;
          const dur = Number(targetPlayer.getDuration?.() ?? 0);
          if (dur > 10) {
            metadataSentRef.current = true;
            if (loadTimeoutTimer) clearTimeout(loadTimeoutTimer);
            const rounded = Math.round(dur);
            metaCbRef.current?.({
              title: targetPlayer.getVideoData?.()?.title,
              landedSeconds: 0,
              durationSeconds: rounded,
            });
            statusCbRef.current?.('metadata_ready', { durationSeconds: rounded });
          }
        };

        playerRef.current = new YT.Player(mountDiv, {
          width: '100%',
          height: '100%',
          videoId,
          playerVars: {
            autoplay: 0,
            controls: previewMode ? 1 : 0,
            disablekb: previewMode ? 0 : 1,
            fs: 0,
            modestbranding: 1,
            rel: 0,
            cc_load_policy: 0,
            iv_load_policy: 3,
            playsinline: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event: any) => {
              if (destroyed) return;
              readyRef.current = true;
              try {
                if (!previewMode) {
                  const iframe = event.target.getIframe?.();
                  if (iframe) {
                    iframe.setAttribute('title', 'Scene Freeze Video Frame');
                    iframe.setAttribute('aria-label', 'Scene Freeze Video Frame');
                  }
                }
                event.target.mute();
                disableCaptions(event.target);
              } catch {
                // ignore
              }

              if (targetTimestampRef.current !== null && targetTimestampRef.current > 0) {
                startSeekToTimestamp(targetTimestampRef.current);
              }

              let attempts = 0;
              const checkMeta = () => {
                if (destroyed || metadataSentRef.current) return;
                finishMetadata(event.target);
                attempts += 1;
                if (!metadataSentRef.current && attempts < 30) {
                  metaPollTimer = setTimeout(checkMeta, 250);
                }
              };
              metaPollTimer = setTimeout(checkMeta, 250);
            },
            onApiChange: (event: any) => {
              if (destroyed) return;
              disableCaptions(event.target);
            },
            onStateChange: (event: any) => {
              if (destroyed) return;
              const targetPlayer = event.target;
              disableCaptions(targetPlayer);
              if (!previewMode) {
                try {
                  const iframe = targetPlayer.getIframe?.();
                  if (iframe && iframe.getAttribute('title') !== 'Scene Freeze Video Frame') {
                    iframe.setAttribute('title', 'Scene Freeze Video Frame');
                    iframe.setAttribute('aria-label', 'Scene Freeze Video Frame');
                  }
                } catch {
                  // ignore
                }
              }
              if (!metadataSentRef.current && (event.data === 5 || event.data === 1 || event.data === 2)) {
                finishMetadata(targetPlayer);
              }
            },
            onError: (event: any) => {
              if (destroyed) return;
              if (loadTimeoutTimer) clearTimeout(loadTimeoutTimer);
              if (metaPollTimer) clearTimeout(metaPollTimer);
              setFrameRevealed(false);
              setPhaseLabel('error');
              errorCbRef.current?.(Number(event?.data ?? 150));
            },
          },
        });
      })
      .catch(() => {
        if (!destroyed) {
          setFrameRevealed(false);
          setPhaseLabel('error');
          errorCbRef.current?.(-3);
        }
      });

    return () => {
      destroyed = true;
      if (metaPollTimer) clearTimeout(metaPollTimer);
      if (loadTimeoutTimer) clearTimeout(loadTimeoutTimer);
      seekCleanupRef.current?.();
      seekCleanupRef.current = null;
      try {
        playerRef.current?.destroy?.();
      } catch {
        // ignore cleanup
      }
      playerRef.current = null;
    };
  }, [videoId, challengeKey, previewMode]);

  useEffect(() => {
    if (timestampSeconds === null || timestampSeconds <= 0) return;
    if (!readyRef.current || seekSettledRef.current) return;
    startSeekToTimestamp(timestampSeconds);
  }, [timestampSeconds, challengeKey]);

  return (
    <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/15 select-none">
      {/*
        CRITICAL: Player container stays strictly opacity: 0 until the video has buffered,
        seeked to the exact timestamp, played muted briefly to render a real frame, and paused!
        Zero thumbnail, title, or loading spinner can ever appear on TV before reveal.
      */}
      <div
        ref={containerRef}
        style={{
          opacity: frameRevealed ? 1 : 0,
          pointerEvents: frameRevealed && !guessMaskEnabled ? 'auto' : 'none',
          transition: 'opacity 180ms ease-out',
        }}
        className="w-full h-full"
      />

      {/* Waiting screen stays cleanly visible until frameRevealed === true */}
      {!frameRevealed && phaseLabel !== 'error' && (
        <div className="absolute inset-0 z-30 bg-black flex flex-col items-center justify-center gap-3 text-center p-8">
          <div className="px-4 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-xs font-black uppercase tracking-[0.25em] text-amber-300">
            MalluGamez • Guess the Movie
          </div>
          <div className="w-10 h-10 rounded-full border-4 border-amber-400 border-t-transparent animate-spin mt-1" />
          <p className="text-xl font-black text-white">{waitingTitle}</p>
          <p className="text-xs text-white/55 max-w-md">{waitingSubtitle}</p>
        </div>
      )}

      {/* Anti-spoiler presentation shields during revealed guessing frame */}
      {guessMaskEnabled && frameRevealed && (
        <>
          <div className="absolute inset-0 z-10 pointer-events-auto" />
          <div
            className="absolute top-0 left-0 right-0 h-16 z-20 bg-black flex items-center justify-between px-4 border-b border-white/10"
            aria-hidden="true"
          >
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-white/80">
              🎬 Scene Freeze Active
            </span>
            {!previewMode && (
              <span className="text-[11px] font-semibold text-white/50">
                Title hidden during guess
              </span>
            )}
          </div>
          {!previewMode && (
            <div
              className="absolute bottom-2 right-2 w-24 h-8 z-20 rounded bg-black/70 pointer-events-auto"
              aria-hidden="true"
            />
          )}
        </>
      )}

      {phaseLabel === 'error' && (
        <div className="absolute inset-0 z-40 bg-black flex flex-col items-center justify-center gap-2 text-center p-6">
          <div className="w-10 h-10 rounded-full border-4 border-amber-400 border-t-transparent animate-spin" />
          <p className="text-base font-bold text-white">Selecting another Malayalam movie…</p>
          <p className="text-xs text-white/50">Previous source could not embed — keeping screen clear</p>
        </div>
      )}
    </div>
  );
}
