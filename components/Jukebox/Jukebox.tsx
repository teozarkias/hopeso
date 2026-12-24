"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLang } from "@/components/LanguageProvider/LanguageProvider";
import { cx } from "@/lib/cx";
import { createDeck, trackUrl, type Track } from "@/lib/records";
import { loadSpotify, type SpotifyApi } from "@/lib/spotify";
import { cueRecord, discard, type Cued } from "./cue";
import { dropNeedle, liftNeedle } from "./needle";
import styles from "./styles.module.css";

const PATIENCE = 3000; // milliseconds of silence after play() before the visitor is asked to tap

type Jukebox = {
  playing: boolean;
  musicOn: boolean;
  warmUp: () => void;
  playNext: () => void;
};

const JukeboxContext = createContext<Jukebox | null>(null);

/**
 * The music for the whole site. It sits above the pages, so a song carries on while the visitor
 * moves from the menu to the gallery. Nothing comes from Spotify until someone reaches for a record.
 *
 * Spotify takes about a second to load a song, so there are two players: the one in view, and a
 * hidden one that already holds the next song and only has to be told to play.
 */
export function JukeboxProvider({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const [track, setTrack] = useState<Track | null>(null);
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false); // shrunk into a circle, with the music paused
  const [playing, setPlaying] = useState(false); // true while sound is coming out; the records turn with it
  const [failed, setFailed] = useState(false);
  const [stuck, setStuck] = useState(false); // asked to play, still silent
  const waitRef = useRef(0); // the timer that decides it is stuck
  const [draw] = useState(createDeck);
  const slotRef = useRef<HTMLDivElement>(null);
  const onRef = useRef<Cued | null>(null); // the record in view
  const nextRef = useRef<Cued | null>(null); // the one waiting out of sight for the next spin
  const wantedRef = useRef(false); // false while the player is shrunk
  const endedRef = useRef(false); // true once the song in view has run out
  const spunRef = useRef(false); // true once a record has been spun during this visit

  /** Phones may refuse to start a song until the visitor taps Spotify's own ▶. This notices. */
  function awaitSound() {
    clearTimeout(waitRef.current);
    waitRef.current = window.setTimeout(function askForTap() {
      liftNeedle();
      setStuck(true);
    }, PATIENCE);
  }

  function stopWaiting() {
    clearTimeout(waitRef.current);
    setStuck(false);
  }

  function start(record: Cued) {
    record.controller!.play();
    awaitSound();
  }

  function cue(api: SpotifyApi): Cued {
    return cueRecord(api, slotRef.current!, draw(), styles.waiting, {
      onReady(record) {
        // asked for before it had finished loading
        if (record === onRef.current && wantedRef.current) start(record);
      },
      onPlayback(record, state) {
        if (record !== onRef.current) return;
        // A phone that refuses may still report "not paused", so only a position past zero counts as sound.
        const audible = !state.isPaused && state.position > 0;
        if (audible) {
          liftNeedle();
          stopWaiting();
        }
        endedRef.current =
          state.duration > 0 && state.position >= state.duration;
        // When a song runs out the player still says "not paused": only the position shows that it ended.
        setPlaying(
          wantedRef.current && audible && state.position < state.duration,
        );
        // Load the following song once this one is sounding, so the two do not compete for the connection.
        if (state.position > 0) nextRef.current ??= cue(api);
      },
    });
  }

  /** Called when the visitor reaches for a record, to have the first song ready before the spin. */
  function warmUp() {
    loadSpotify()
      .then(function cueFirst(api) {
        // Later songs are loaded by onPlayback. A touch also focuses the record after the spin,
        // and loading another song then would slow down the one just asked for.
        if (!onRef.current) nextRef.current ??= cue(api);
      })
      .catch(function reportedOnPlay() {});
  }

  function putOn(api: SpotifyApi) {
    const record = nextRef.current ?? cue(api);
    nextRef.current = null;
    discard(onRef.current);
    onRef.current = record;
    endedRef.current = false;
    record.box.className = "";
    setTrack(record.track);
    setPlaying(false);
    stopWaiting();
    // if it is not ready, or the player has been shrunk meanwhile, onReady or restore() starts it
    if (record.ready && wantedRef.current) start(record);
  }

  /** Puts on another song. */
  function playNext() {
    if (!spunRef.current) dropNeedle(); // first spin of the visit only: covers the silence until the song starts
    spunRef.current = true;
    wantedRef.current = true;
    setOpen(true);
    setSmall(false);
    setFailed(false);
    loadSpotify()
      .then(putOn)
      .catch(function showLink() {
        liftNeedle();
        stopWaiting();
        setTrack(draw());
        setFailed(true);
      });
  }

  /** Spotify's player may not be hidden while it plays, so shrinking it pauses the song. */
  function shrink() {
    wantedRef.current = false;
    liftNeedle();
    stopWaiting();
    onRef.current?.controller?.pause();
    setPlaying(false);
    setSmall(true);
  }

  function restore() {
    wantedRef.current = true;
    setSmall(false);
    const record = onRef.current;
    if (!record?.ready) return; // onReady starts it
    if (endedRef.current) record.controller!.play();
    else record.controller!.resume(); // from where it was paused
    awaitSound();
  }

  return (
    <JukeboxContext.Provider
      value={{ playing, musicOn: open && !small && !failed, warmUp, playNext }}
    >
      {children}
      {/* made invisible rather than removed: the next song loads in here, also while it is closed */}
      <aside
        className={cx(styles.player, (!open || small) && styles.closed)}
        aria-label={t.jukebox.player}
      >
        <div ref={slotRef} className={styles.slot} hidden={failed} />
        {failed && track && (
          <p className={styles.failed}>
            {t.jukebox.failed}{" "}
            <a href={trackUrl(track)} target="_blank" rel="noopener noreferrer">
              {track.song}, {track.artist}
            </a>
          </p>
        )}
        <button
          type="button"
          className={styles.shrink}
          onClick={shrink}
          aria-label={t.jukebox.shrink}
        >
          −
        </button>
        {stuck && !failed && (
          <p className={styles.tap} role="status">
            {t.jukebox.tap}
          </p>
        )}
      </aside>
      {small && (
        <button
          type="button"
          className={styles.circle}
          onClick={restore}
          aria-label={t.jukebox.restore}
          autoFocus
        />
      )}
    </JukeboxContext.Provider>
  );
}

export function useJukebox(): Jukebox {
  const jukebox = useContext(JukeboxContext);
  if (!jukebox)
    throw new Error("useJukebox must be used inside <JukeboxProvider>");
  return jukebox;
}
