import { trackUri, type Track } from "@/lib/records";
import type { PlaybackState, SpotifyApi, SpotifyController } from "@/lib/spotify";

/** One Spotify player holding one song. */
export type Cued = {
  track: Track;
  box: HTMLDivElement;
  controller: SpotifyController | null;
  ready: boolean; // Spotify has loaded the song, so play() will answer at once
};

type Listeners = {
  onReady: (record: Cued) => void;
  onPlayback: (record: Cued, state: PlaybackState) => void;
};

/** Builds a player for a song inside `slot`. Its box carries `className` until the record is put on. */
export function cueRecord(api: SpotifyApi, slot: HTMLElement, track: Track, className: string, listeners: Listeners): Cued {
  // Spotify replaces the inner element with its frame, so both are made here and not by React.
  const box = document.createElement("div");
  const element = document.createElement("div");
  box.className = className;
  box.appendChild(element);
  slot.appendChild(box);

  const record: Cued = { track, box, controller: null, ready: false };
  api.createController(element, { uri: trackUri(track), width: "100%", height: 80 }, function keep(controller) {
    if (!box.isConnected) return controller.destroy(); // thrown away while it was loading
    record.controller = controller;
    controller.addListener("ready", function loaded() {
      if (record.ready) return;
      record.ready = true;
      listeners.onReady(record);
    });
    controller.addListener("playback_update", function report({ data }) {
      listeners.onPlayback(record, data);
    });
  });
  return record;
}

export function discard(record: Cued | null) {
  record?.controller?.destroy();
  record?.box.remove();
}
