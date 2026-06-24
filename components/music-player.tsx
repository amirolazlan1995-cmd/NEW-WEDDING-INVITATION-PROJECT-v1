"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MusicPlayer({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("wedding-music-muted");
    const shouldMute = saved ? saved === "true" : true;
    setMuted(shouldMute);
  }, []);

  useEffect(() => {
    if (!audio.current) return;
    audio.current.muted = muted;
    localStorage.setItem("wedding-music-muted", String(muted));
    if (!muted) audio.current.play().catch(() => undefined);
  }, [muted]);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <audio ref={audio} src={src} loop preload="none" />
      <Button size="icon" variant="ghost" onClick={() => setMuted((value) => !value)} aria-label={muted ? "Play music" : "Mute music"}>
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </Button>
    </div>
  );
}
