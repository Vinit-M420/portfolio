"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Song } from "@/items/site";
import { Player } from "./Player";
import { trackId, type Playback } from "./spotify";
import s from "./header.module.css";

// Tonearm angles, in degrees from its rest, that put the stylus on the first and last groove.
const FIRST_GROOVE = 22;
const LAST_GROOVE = 39;

/** The owner's favourite song. The arm and the disc only move while Spotify says the song is playing. */
export function Record({ song }: { song: Song }) {
  const id = trackId(song.spotifyUrl);
  const name = `Vinit's current favourite song: ${song.title} by ${song.artist}`;

  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false); // nothing is fetched from Spotify before the first press
  const [played, setPlayed] = useState(false);
  const [arm, setArm] = useState<number | null>(null); // null: at rest, nothing playing

  const onPlayback = useCallback(({ isPaused, isBuffering, position, duration }: Playback) => {
    const progress = duration > 0 ? position / duration : 0;
    const playing = !isPaused && !isBuffering && progress < 1;
    if (playing) setPlayed(true);
    setArm(playing ? Math.round(FIRST_GROOVE + progress * (LAST_GROOVE - FIRST_GROOVE)) : null);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onOutside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  const face = (
    <>
      <span className={s.song}>
        <span>{song.title}</span>
        <span>{song.artist}</span>
      </span>
      <Turntable arm={arm} />
    </>
  );

  if (!id) {
    return <a href={song.spotifyUrl} aria-label={`${name}, on Spotify`} className={`${s.record} ${s.toggle}`}>{face}</a>;
  }

  return (
    <div ref={root} className={s.record} data-floating={open || played || undefined}>
      <button ref={button} type="button" className={s.toggle}
        aria-label={arm === null ? name : `${name}, playing now`} aria-expanded={open} aria-controls={panelId}
        onClick={() => { setLoaded(true); setOpen(!open); }}>
        {face}
      </button>
      {/* Hidden, never unmounted: closing the panel leaves the song playing */}
      <div id={panelId} role="group" aria-label="Song player" className={s.panel} data-open={open || undefined}>
        <div className={s.panelHead}>
          <p>My current favourite</p>
          <a href={`https://open.spotify.com/track/${id}`}>Open in Spotify</a>
        </div>
        {loaded && <Player id={id} title={`Spotify player: ${song.title} by ${song.artist}`} onPlayback={onPlayback} />}
        <p className={s.panelNote}>Closing this won&apos;t stop the music.</p>
      </div>
    </div>
  );
}

function Turntable({ arm }: { arm: number | null }) {
  return (
    <svg viewBox="0 0 62 52" width="62" height="52" aria-hidden="true" className={s.turntable} data-playing={arm !== null || undefined}>
      <g className={s.disc}>
        <circle className={s.edge} cx="26" cy="26" r="24" />
        {/* Broken grooves, so that the turning can be seen */}
        <circle className={s.groove} cx="26" cy="26" r="20" pathLength="100" strokeDasharray="38 12" />
        <circle className={s.groove} cx="26" cy="26" r="16.5" pathLength="100" strokeDasharray="30 20" strokeDashoffset="-4" />
        <circle className={s.groove} cx="26" cy="26" r="13" pathLength="100" strokeDasharray="40 10" strokeDashoffset="3" />
        <circle className={s.label} cx="26" cy="26" r="8.5" />
        <path className={s.labelMark} d="M19.75 26H22.25M29.75 26H32.25" />
        <circle className={s.spindle} cx="26" cy="26" r="1.5" />
      </g>
      <g className={s.arm} style={{ rotate: `${arm ?? 0}deg` }}>
        <path d="M56 9V35L54.5 40" />
        <path className={s.head} d="M55.5 37L53.5 43" />
        <circle cx="56" cy="9" r="4" />
      </g>
    </svg>
  );
}
