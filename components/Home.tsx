"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "./AppProvider";
import { Button } from "./ui";
import { isActive } from "@/lib/round";

/** The welcome entrance plays once per visit (first render of the home in this tab). */
let introPlayed = false;

export function Home() {
  const [intro] = useState(() => {
    if (typeof window === "undefined") return true;
    if (introPlayed) return false;
    introPlayed = true;
    return true;
  });
  const { t, round, startRound } = useApp();
  const router = useRouter();
  const playing = isActive(round);

  return (
    <div className={`inicio${intro ? " inicio--intro" : ""}`}>
      <div className="inicio__carta">
        <h1 className="sr-only">{t.brand}</h1>
        {t.home.letter.map((p, i) => (
          <p key={i} className="t-texto-m">
            {p}
          </p>
        ))}
        <p className="t-mano-firma texto-acento inicio__firma">{t.home.signature}</p>
      </div>
      <div className="inicio__accion">
        <Button
          className="boton--ancho"
          onClick={() => {
            if (!playing) startRound();
            router.push("/jugar");
          }}
        >
          {playing ? t.home.keepPlaying : t.home.play}
        </Button>
        <p className="t-etiqueta-s texto-acento">{t.home.meta}</p>
      </div>
    </div>
  );
}
