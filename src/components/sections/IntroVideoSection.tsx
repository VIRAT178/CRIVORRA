import React from 'react';
import { Loader2, Play } from 'lucide-react';
const INTRO_THUMBNAIL_MOBILE_URL = '/Herothumbnail%20for%20mobile.png?v=2';
const INTRO_THUMBNAIL_DESKTOP_URL =
  '/hero%20thumbnail%20image%20for%20desktop.png?v=2';

const YOUTUBE_VIDEO_ID = 'Ku-NUqDD53M';
const YOUTUBE_EMBED_BASE_URL = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  destroy: () => void;
  getIframe: () => HTMLIFrameElement;
}

interface YTPlayerEvent {
  target: YTPlayer;
}

interface YTOnStateChangeEvent {
  target: YTPlayer;
  data: number;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      width?: number | string;
      height?: number | string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YTPlayerEvent) => void;
        onStateChange?: (event: YTOnStateChangeEvent) => void;
        onAutoplayBlocked?: (event: YTPlayerEvent) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window is not available'));
  }

  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }

  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        ytApiPromise = null;
        reject(new Error('YouTube IFrame API failed to initialize'));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error('Could not load YouTube IFrame API'));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export const IntroVideoSection: React.FC = () => {
  const playerHostRef = React.useRef<HTMLDivElement | null>(null);
  const playerRef = React.useRef<YTPlayer | null>(null);
  const playerTokenRef = React.useRef<object>({});
  const fallbackTimerRef = React.useRef<number | null>(null);

  const [hasActivated, setHasActivated] = React.useState(false);
  const [isIframeVisible, setIsIframeVisible] = React.useState(false);
  const [isStarting, setIsStarting] = React.useState(false);
  const [useFallbackIframe, setUseFallbackIframe] = React.useState(false);
  const [playbackError, setPlaybackError] = React.useState(false);

  React.useEffect(() => {
    void loadYouTubeIframeApi().catch(() => {});

    const handleOtherVideoPlay = (event: Event) => {
      const activeTarget = (event as CustomEvent<unknown>).detail;
      if (activeTarget !== playerTokenRef.current) {
        playerRef.current?.pauseVideo?.();
      }
    };

    window.addEventListener('crivorra:video-play', handleOtherVideoPlay);
    return () => {
      window.removeEventListener('crivorra:video-play', handleOtherVideoPlay);
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
  }, []);

  const clearFallbackTimer = React.useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const createYouTubePlayer = React.useCallback(
    (YT: YTNamespace) => {
      const host = playerHostRef.current;
      if (!host || playerRef.current) return;

      const playerVars: Record<string, string | number> = {
        autoplay: 1,
        mute: 0,
        controls: 1,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
        enablejsapi: 1,
      };

      if (window.location.origin.startsWith('http')) {
        playerVars.origin = window.location.origin;
      }

      const player = new YT.Player(host, {
        videoId: YOUTUBE_VIDEO_ID,
        width: '100%',
        height: '100%',
        playerVars,
        events: {
          onReady: (event) => {
            const iframe = event.target.getIframe();
            if (iframe) {
              iframe.className = 'block h-full w-full border-0';
              iframe.setAttribute(
                'allow',
                'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
              );
              iframe.setAttribute('allowfullscreen', '');
              iframe.title = 'Crivorra Digitals introduction video';
            }

            event.target.unMute();
            event.target.setVolume(100);
            event.target.playVideo();

            clearFallbackTimer();
            fallbackTimerRef.current = window.setTimeout(() => {
              setIsIframeVisible(true);
              setIsStarting(false);
            }, 1200);
          },
          onStateChange: (event) => {
            if (event.data === YT.PlayerState.PLAYING) {
              clearFallbackTimer();
              if (event.target.isMuted()) {
                event.target.unMute();
                event.target.setVolume(100);
              }
              setIsIframeVisible(true);
              setIsStarting(false);
              setPlaybackError(false);
              window.dispatchEvent(
                new CustomEvent('crivorra:video-play', {
                  detail: playerTokenRef.current,
                }),
              );
            }
          },
          onAutoplayBlocked: (event) => {
            clearFallbackTimer();
            event.target.unMute();
            event.target.setVolume(100);
            setIsIframeVisible(true);
            setIsStarting(false);
          },
          onError: () => {
            clearFallbackTimer();
            setIsStarting(false);
            setIsIframeVisible(true);
            setPlaybackError(true);
          },
        },
      });

      playerRef.current = player;
    },
    [clearFallbackTimer],
  );

  const handlePlayWithSound = () => {
    window.dispatchEvent(
      new CustomEvent('crivorra:video-play', {
        detail: playerTokenRef.current,
      }),
    );

    setPlaybackError(false);
    setHasActivated(true);

    if (playerRef.current) {
      playerRef.current.unMute();
      playerRef.current.setVolume(100);
      playerRef.current.playVideo();
      setIsIframeVisible(true);
      setIsStarting(false);
      return;
    }

    setIsStarting(true);

    if (window.YT?.Player) {
      createYouTubePlayer(window.YT);
      return;
    }

    void loadYouTubeIframeApi()
      .then((YT) => {
        createYouTubePlayer(YT);
      })
      .catch(() => {
        setUseFallbackIframe(true);
        setIsIframeVisible(true);
        setIsStarting(false);
      });
  };

  return (
    <section
      id="home"
      aria-labelledby="crivorra-video-heading"
      className="relative w-full overflow-hidden bg-[#FCFCFD] pt-[102px] sm:pt-[114px] md:pt-[122px] lg:flex lg:h-dvh lg:min-h-[540px] lg:flex-col lg:pt-[130px] xl:pt-[138px] text-[#0A0F1D]"
    >
      <h1 id="crivorra-video-heading" className="sr-only">
        Crivorra Digitals introduction
      </h1>
      <div className="relative aspect-video w-full overflow-hidden bg-black lg:aspect-auto lg:min-h-0 lg:flex-1">
        <div
          className={`absolute inset-0 h-full w-full ${
            isIframeVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <div ref={playerHostRef} className="h-full w-full" />
        </div>

        {useFallbackIframe && (
          <iframe
            className="absolute inset-0 block h-full w-full border-0"
            src={`${YOUTUBE_EMBED_BASE_URL}?autoplay=1&mute=0&playsinline=1&rel=0&modestbranding=1`}
            title="Crivorra Digitals introduction video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}

        {!isIframeVisible && (
          <>
            <picture className="absolute inset-0 block h-full w-full bg-black">
              <source
                media="(min-width: 1024px)"
                srcSet={INTRO_THUMBNAIL_DESKTOP_URL}
              />
              <img
                src={INTRO_THUMBNAIL_MOBILE_URL}
                alt="Crivorra Digitals introduction video thumbnail"
                className="block h-full w-full object-cover lg:object-contain"
                loading="eager"
                decoding="async"
              />
            </picture>
            <button
              type="button"
              onClick={handlePlayWithSound}
              disabled={hasActivated && isStarting}
              className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#0066FF] text-white shadow-[0_0_40px_rgba(0,102,255,0.55)] transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-wait sm:h-18 sm:w-18"
              aria-label="Play introduction video with sound"
            >
              {isStarting ? (
                <Loader2 className="h-7 w-7 animate-spin sm:h-8 sm:w-8" />
              ) : (
                <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
              )}
            </button>
          </>
        )}

        {playbackError && (
          <p
            className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg bg-black/80 px-4 py-2 text-center text-sm text-white"
            role="alert"
          >
            Could not load the YouTube player. Please try again.
          </p>
        )}
      </div>
    </section>
  );
};
