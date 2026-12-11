"use client";
import { useEffect, useRef, useState } from "react";
import { loadSpotify, type Playback } from "./spotify";
import s from "./header.module.css";

/** Spotify's embed. Reports playback when the iFrame API is available; otherwise it is the ordinary iframe. */
export function Player({ id, title, onPlayback }: {
  id: string;
  title: string;
  onPlayback: (playback: Playback) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    let live = true;
    let destroy: (() => void) | undefined;
    // The API replaces the element it is given, so hand it one React doesn't own.
    const slot = document.createElement("div");
    host.current!.append(slot);

    loadSpotify().then((api) => {
      if (!live) return;
      api.createController(slot, { uri: `spotify:track:${id}`, width: "100%", height: "152" }, (controller) => {
        host.current?.querySelector("iframe")?.setAttribute("title", title);
        controller.addListener("playback_update", (e) => onPlayback(e.data));
        destroy = () => controller.destroy();
      });
    }).catch(() => live && setPlain(true));

    return () => {
      live = false;
      destroy?.();
      slot.remove();
    };
  }, [id, title, onPlayback]);

  return (
    <div className={s.player}>
      <p>Loading the player</p>
      <div ref={host} />
      {plain && (
        <iframe title={title} src={`https://open.spotify.com/embed/track/${id}`} width="100%" height="152"
          allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
      )}
    </div>
  );
}
