/** The parts of Spotify's iFrame API that the site uses: https://developer.spotify.com/documentation/embeds */
export type PlaybackState = { isPaused: boolean; isBuffering: boolean; position: number; duration: number };

export type SpotifyController = {
  play(): void;
  pause(): void;
  resume(): void;
  destroy(): void;
  addListener(event: "ready", listener: () => void): void;
  addListener(event: "playback_update", listener: (event: { data: PlaybackState }) => void): void;
};

export type SpotifyApi = {
  createController(
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    callback: (controller: SpotifyController) => void,
  ): void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
  }
}

let loading: Promise<SpotifyApi> | null = null;

/** Adds Spotify's script the first time it is asked for, never on page load. */
export function loadSpotify(): Promise<SpotifyApi> {
  loading ??= new Promise(function inject(resolve, reject) {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.onerror = function giveUp() {
      script.remove();
      loading = null; // try again at the next spin
      reject(new Error("Spotify did not load"));
    };
    document.body.appendChild(script);
  });
  return loading;
}
