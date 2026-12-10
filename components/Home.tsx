"use client";

import { useRouter } from "next/navigation";
import { useApp } from "./AppProvider";
import { Button } from "./ui";
import { isActive } from "@/lib/round";

export function Home() {
  const { t, round, startRound } = useApp();
  const router = useRouter();
  const playing = isActive(round);

  return (
    <div className="inicio">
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
