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
  waitingTimestampLabel?: string;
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
  waitingTimestampLabel,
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

  const [phaseLabel, setPhaseLabel] = useState<'loading' | 'awaiting_timestamp' | 'seeking' | 'ready' | 'error'>('loading');

  targetTimestampRef.current = timestampSeconds;

  const statusCbRef = useRef(onStatusChange);
  const errorCbRef = useRef(onEmbedError);
  const metaCbRef = useRef(onVideoMetadata);
  statusCbRef.current = onStatusChange;
  errorCbRef.current = onEmbedError;
  metaCbRef.current = onVideoMetadata;

  const seekCleanupRef = useRef<(() => void) | null>(null);

  function startSeekToTimestamp(targetSeconds: number) {
    const player = playerRef.current;
    if (!player || !readyRef.current || seekSettledRef.current) return;

    seekCleanupRef.current?.();
    let cancelled = false;
    let seekAttempts = 0;
    let checkTimer: ReturnType<typeof setTimeout> | null = null;

    setPhaseLabel('seeking');
    statusCbRef.current?.('seeking');

    try {
      player.mute();
      player.seekTo(targetSeconds, true);
      player.playVideo();
    } catch {
      // retry via poll
    }

    const pollSeek = () => {
      if (cancelled || seekSettledRef.current) return;
      try {
        const st = player.getPlayerState?.();
        const current = Number(player.getCurrentTime?.() ?? 0);
        const dur = Number(player.getDuration?.() ?? 0);

        if (st === 1) {
          if (Math.abs(current - targetSeconds) > 6 && seekAttempts < 3) {
            seekAttempts += 1;
            player.seekTo(targetSeconds, true);
            checkTimer = setTimeout(pollSeek, 300);
            return;
          }
          // Freeze right on decoded frame!
          checkTimer = setTimeout(() => {
            if (cancelled || seekSettledRef.current) return;
            try {
              player.mute();
              player.pauseVideo();
              const landed = Number(player.getCurrentTime?.() ?? targetSeconds);
              const vData = player.getVideoData?.();
              seekSettledRef.current = true;
              setPhaseLabel('ready');
              metaCbRef.current?.({
                title: typeof vData?.title === 'string' ? vData.title : undefined,
                landedSeconds: landed,
                durationSeconds: dur > 0 ? Math.round(dur) : undefined,
              });
              statusCbRef.current?.('paused_ready', {
                durationSeconds: dur > 0 ? Math.round(dur) : undefined,
              });
            } catch {
              // ignore
            }
          }, 220);
          return;
        }
      } catch {
        // ignore
      }
      checkTimer = setTimeout(pollSeek, 200);
    };

    const hardFallback = setTimeout(() => {
      if (!cancelled && !seekSettledRef.current) {
        try {
          player.mute();
          player.pauseVideo();
        } catch {
          // ignore
        }
        seekSettledRef.current = true;
        setPhaseLabel('ready');
        statusCbRef.current?.('paused_ready');
      }
    }, 6500);

    checkTimer = setTimeout(pollSeek, 250);

    seekCleanupRef.current = () => {
      cancelled = true;
      if (checkTimer) clearTimeout(checkTimer);
      clearTimeout(hardFallback);
    };
  }

  // Mount & cue YouTube player once per challengeKey/videoId
  useEffect(() => {
    let destroyed = false;
    readyRef.current = false;
    metadataSentRef.current = false;
    seekSettledRef.current = false;
    seekCleanupRef.current?.();
    seekCleanupRef.current = null;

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

            if (targetTimestampRef.current !== null && targetTimestampRef.current > 0) {
              startSeekToTimestamp(targetTimestampRef.current);
            } else {
              setPhaseLabel('awaiting_timestamp');
            }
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
                event.target.cueVideoById({ videoId, startSeconds: targetTimestampRef.current ?? 1 });
              } catch {
                // ignore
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
            onStateChange: (event: any) => {
              if (destroyed) return;
              const targetPlayer = event.target;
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
              setPhaseLabel('error');
              errorCbRef.current?.(Number(event?.data ?? 150));
            },
          },
        });
      })
      .catch(() => {
        if (!destroyed) {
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

  // Trigger seek as soon as player-chosen HH:MM:SS timestamp arrives!
  useEffect(() => {
    if (timestampSeconds === null || timestampSeconds <= 0) return;
    if (!readyRef.current || seekSettledRef.current) return;
    startSeekToTimestamp(timestampSeconds);
  }, [timestampSeconds, challengeKey]);

  return (
    <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/15 select-none">
      <div
        ref={containerRef}
        className={`w-full h-full ${guessMaskEnabled ? 'pointer-events-none' : ''}`}
      />

      {/* Opaque anti-spoiler curtain while loading, awaiting timestamp, or seeking */}
      {(phaseLabel === 'loading' || phaseLabel === 'awaiting_timestamp' || phaseLabel === 'seeking') && (
        <div className="absolute inset-0 z-20 bg-gray-950/98 flex flex-col items-center justify-center gap-3 text-center p-6">
          {phaseLabel === 'awaiting_timestamp' ? (
            <>
              <div className="text-5xl animate-pulse">⏱️</div>
              <p className="text-xl font-black text-amber-300">
                {waitingTimestampLabel || 'Waiting for active player to pick a timestamp (HH:MM:SS)…'}
              </p>
              <p className="text-xs text-white/55">
                Random Malayalam movie cued privately — frame stays hidden until timestamp is locked!
              </p>
            </>
          ) : (
            <>
              <div className="w-10 h-10 rounded-full border-4 border-amber-400 border-t-transparent animate-spin" />
              <p className="text-base font-bold text-white">
                {phaseLabel === 'loading' ? 'Checking YouTube movie embed…' : 'Jumping to player timestamp frame…'}
              </p>
              <p className="text-xs text-white/50">
                Audio muted & spoilers hidden while frame locks into position
              </p>
            </>
          )}
        </div>
      )}

      {/* Anti-spoiler presentation shields during guessing */}
      {guessMaskEnabled && phaseLabel === 'ready' && (
        <>
          <div className="absolute inset-0 z-10 pointer-events-auto" />
          <div
            className="absolute top-0 left-0 right-0 h-20 z-20 bg-gradient-to-b from-black via-black/95 to-transparent flex items-start justify-between px-4 pt-3"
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
        <div className="absolute inset-0 z-30 bg-red-950/90 flex flex-col items-center justify-center gap-2 text-center p-6">
          <div className="text-4xl">⚠️</div>
          <p className="text-base font-bold text-red-200">Video unavailable or embedding blocked</p>
          <p className="text-xs text-red-300/75">Automatically selecting another movie…</p>
        </div>
      )}
    </div>
  );
}
