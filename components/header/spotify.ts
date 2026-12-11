/** Track id from a Spotify link or URI, or null if it isn't a track we can embed. */
export function trackId(link: string) {
  const match = link.trim().match(
    /^(?:spotify:track:|(?:https?:\/\/)?(?:open|play)\.spotify\.com\/(?:intl-[\w-]+\/)?(?:embed\/)?track\/)([A-Za-z0-9]{22})(?![A-Za-z0-9])/i,
  );
  return match?.[1] ?? null;
}

export type Playback = { isPaused: boolean; isBuffering: boolean; position: number; duration: number };

type Controller = {
  addListener(event: "playback_update", handler: (e: { data: Playback }) => void): void;
  destroy(): void;
};

type IframeApi = {
  createController(
    target: HTMLElement,
    options: { uri: string; width: string; height: string },
    onCreate: (controller: Controller) => void,
  ): void;
};

declare global {
  interface Window { onSpotifyIframeApiReady?: (api: IframeApi) => void }
}

let api: Promise<IframeApi> | undefined;

/** Loads Spotify's iFrame API once. Rejects if it is blocked, offline or slow, so the caller can use a plain embed. */
export function loadSpotify() {
  return (api ??= new Promise<IframeApi>((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.onerror = reject;
    document.head.append(script);
    // That script loads a second one, whose failure can only be noticed by waiting.
    setTimeout(() => reject(new Error("Spotify iFrame API timed out")), 6000);
  }));
}
