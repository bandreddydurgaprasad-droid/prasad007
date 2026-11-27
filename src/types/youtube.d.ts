// YouTube IFrame Player API TypeScript definitions

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          videoId?: string;
          playerVars?: {
            autoplay?: 0 | 1;
            mute?: 0 | 1;
            controls?: 0 | 1;
            rel?: 0 | 1;
            modestbranding?: 0 | 1;
            playsinline?: 0 | 1;
            enablejsapi?: 0 | 1;
            origin?: string;
            widget_referrer?: string;
            fs?: 0 | 1;
            iv_load_policy?: 1 | 3;
            disablekb?: 0 | 1;
          };
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: (event: { data: number; target: YTPlayerInstance }) => void;
            onPlaybackQualityChange?: (event: { data: string; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState: {
        UNSTARTED: -1;
        ENDED: 0;
        PLAYING: 1;
        PAUSED: 2;
        BUFFERING: 3;
        CUED: 5;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  getPlayerState: () => number;
  getCurrentTime: () => number;
  getDuration: () => number;
  getVideoLoadedFraction: () => number;
  getPlaybackQuality: () => string;
  setPlaybackQuality: (suggestedQuality: string) => void;
  getAvailableQualityLevels: () => string[];
  getVideoUrl: () => string;
  getVideoEmbedCode: () => string;
  destroy: () => void;
  getIframe: () => HTMLIFrameElement;
}
