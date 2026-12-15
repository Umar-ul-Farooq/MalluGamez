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
  timestampSeconds: number;
  challengeKey: string; // unique per challenge/preview load
  guessMaskEnabled?: boolean; // masks top bar / disables clicks during guessing
  previewMode?: boolean;
  onStatusChange?: (status: 'loading' | 'seeking' | 'paused_ready') => void;
  onEmbedError?: (errorCode: number) => void;
  onVideoMetadata?: (meta: { title?: string; landedSeconds: number }) => void;
}

export default function YouTubeFramePlayer({
  videoId,
  timestampSeconds,
  challengeKey,
  guessMaskEnabled = true,
  previewMode = false,
  onStatusChange,
  onEmbedError,
  onVideoMetadata,
}: YouTubeFramePlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const [phaseLabel, setPhaseLabel] = useState<'loading' | 'seeking' | 'ready' | 'error'>('loading');

  // Keep latest callbacks in refs so player effect only restarts on challengeKey/videoId/timestampSeconds
  const statusCbRef = useRef(onStatusChange);
  const errorCbRef = useRef(onEmbedError);
  const metaCbRef = useRef(onVideoMetadata);
  statusCbRef.current = onStatusChange;
  errorCbRef.current = onEmbedError;
  metaCbRef.current = onVideoMetadata;

  useEffect(() => {
    let destroyed = false;
    let settled = false;
    let seekCheckTimer: ReturnType<typeof setTimeout> | null = null;
    let loadTimeoutTimer: ReturnType<typeof setTimeout> | null = null;

    setPhaseLabel('loading');
    statusCbRef.current?.('loading');

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (destroyed || !containerRef.current) return;

        // Create a fresh mount node inside containerRef so YT.Player replaces only inner element cleanly
        containerRef.current.innerHTML = '';
        const mountEl = document.createElement('div');
        containerRef.current.appendChild(mountEl);

        let seekAttempts = 0;

        loadTimeoutTimer = setTimeout(() => {
          if (!destroyed && !settled) {
            settled = true;
            setPhaseLabel('error');
            errorCbRef.current?.(-1);
          }
        }, 14000);

        playerRef.current = new YT.Player(mountEl, {
          width: '100%',
          height: '100%',
          videoId,
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            iv_load_policy: 3,
            fs: 0,
            disablekb: 1,
            playsinline: 1,
            start: timestampSeconds,
            origin: window.location.origin,
          },
          events: {
            onReady: (event: any) => {
              if (destroyed) return;
              try {
                event.target.mute();
                setPhaseLabel('seeking');
                statusCbRef.current?.('seeking');
                event.target.loadVideoById({
                  videoId,
                  startSeconds: timestampSeconds,
                });
              } catch {
                if (!settled) {
                  settled = true;
                  setPhaseLabel('error');
                  errorCbRef.current?.(-2);
                }
              }
            },
            onStateChange: (event: any) => {
              if (destroyed || settled) return;
              const YTState = YT.PlayerState;

              if (event.data === YTState.BUFFERING) {
                setPhaseLabel('seeking');
                statusCbRef.current?.('seeking');
                return;
              }

              if (event.data === YTState.PLAYING) {
                const targetPlayer = event.target;
                const current = Number(targetPlayer.getCurrentTime?.() ?? 0);

                // Verify we landed near the target timestamp before freezing frame
                if (Math.abs(current - timestampSeconds) > 4 && seekAttempts < 2) {
                  seekAttempts += 1;
                  targetPlayer.seekTo(timestampSeconds, true);
                  return;
                }

                // Pause cleanly once keyframe is rendered
                seekCheckTimer = setTimeout(() => {
                  if (destroyed || settled) return;
                  try {
                    targetPlayer.mute();
                    targetPlayer.pauseVideo();
                    const landed = Number(targetPlayer.getCurrentTime?.() ?? timestampSeconds);
                    const vData = targetPlayer.getVideoData?.();
                    settled = true;
                    if (loadTimeoutTimer) clearTimeout(loadTimeoutTimer);
                    setPhaseLabel('ready');
                    metaCbRef.current?.({
                      title: typeof vData?.title === 'string' ? vData.title : undefined,
                      landedSeconds: landed,
                    });
                    statusCbRef.current?.('paused_ready');
                  } catch {
                    // ignore
                  }
                }, 220);
              }
            },
            onError: (event: any) => {
              if (destroyed || settled) return;
              settled = true;
              if (loadTimeoutTimer) clearTimeout(loadTimeoutTimer);
              setPhaseLabel('error');
              errorCbRef.current?.(Number(event?.data ?? 150));
            },
          },
        });
      })
      .catch(() => {
        if (!destroyed && !settled) {
          settled = true;
          setPhaseLabel('error');
          errorCbRef.current?.(-3);
        }
      });

    return () => {
      destroyed = true;
      if (seekCheckTimer) clearTimeout(seekCheckTimer);
      if (loadTimeoutTimer) clearTimeout(loadTimeoutTimer);
      try {
        playerRef.current?.destroy?.();
      } catch {
        // ignore cleanup error
      }
      playerRef.current = null;
    };
  }, [videoId, timestampSeconds, challengeKey]);

  return (
    <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/15 select-none">
      {/* Embedded YouTube IFrame container */}
      <div
        ref={containerRef}
        className={`w-full h-full ${guessMaskEnabled ? 'pointer-events-none' : ''}`}
      />

      {/* While seeking/loading: opaque curtain covers everything so title overlays or early frames don't leak */}
      {(phaseLabel === 'loading' || phaseLabel === 'seeking') && (
        <div className="absolute inset-0 z-20 bg-gray-950/95 flex flex-col items-center justify-center gap-3 text-center p-6">
          <div className="w-10 h-10 rounded-full border-4 border-amber-400 border-t-transparent animate-spin" />
          <p className="text-base font-bold text-white">
            {phaseLabel === 'loading' ? 'Loading movie scene…' : 'Seeking to timestamp frame…'}
          </p>
          <p className="text-xs text-white/50">
            Audio muted & spoilers hidden while frame locks into position
          </p>
        </div>
      )}

      {/* Anti-spoiler presentation shields during guessing (does not remove mandatory YT branding in corner, covers top header strip & blocks click-through to youtube.com) */}
      {guessMaskEnabled && phaseLabel === 'ready' && (
        <>
          {/* Transparent click blocker across whole frame so nobody clicks out to youtube.com */}
          <div className="absolute inset-0 z-10 pointer-events-auto" />
          {/* Top bar shield over YouTube title/share/watch-later strip */}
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
          {/* Bottom control-strip dark gradient */}
          <div
            className="absolute bottom-0 left-0 right-0 h-12 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </>
      )}

      {phaseLabel === 'error' && (
        <div className="absolute inset-0 z-30 bg-gray-950/95 flex flex-col items-center justify-center gap-2 text-center p-6">
          <span className="text-4xl">⚠️</span>
          <p className="text-base font-bold text-red-300">Video unavailable or embedding restricted</p>
          <p className="text-xs text-white/55">
            {previewMode
              ? 'This YouTube video cannot be embedded in external players or is unavailable.'
              : 'Skipping cleanly to another challenge…'}
          </p>
        </div>
      )}
    </div>
  );
}
