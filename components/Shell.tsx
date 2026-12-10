"use client";

// Global / Cabecera + Juego / Navegación global (móvil: barra inferior; escritorio: cabecera)
// + Investigación · Pausa de la partida (opens from the game, keeps the round).

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useApp } from "./AppProvider";
import { ArrowLeftIcon, BookIcon, HomeIcon, LanguagesIcon } from "./Illustrations";
import { Dialog } from "./ui";
import { isActive } from "@/lib/round";

export function Shell({ children }: { children: React.ReactNode }) {
  const { t, toggleLocale, round, locale } = useApp();
  const path = usePathname();
  const [pause, setPause] = useState(false);
  const inGame = path.startsWith("/jugar");
  const section = path === "/" ? "home" : path.startsWith("/investigacion") ? "research" : null;

  const nav = (
    <nav className="nav-global" aria-label={t.nav.label}>
      <Link href="/" className={`nav-global__acceso${section === "home" ? " nav-global__acceso--seleccionado" : ""}`} aria-current={section === "home" ? "page" : undefined}>
        <HomeIcon />
        <span className="t-texto-xs">{t.nav.home}</span>
      </Link>
      {inGame && isActive(round) ? (
        <button type="button" className="nav-global__acceso" onClick={() => setPause(true)} aria-haspopup="dialog">
          <BookIcon />
          <span className="t-texto-xs">{t.nav.research}</span>
        </button>
      ) : (
        <Link
          href="/investigacion"
          className={`nav-global__acceso${section === "research" ? " nav-global__acceso--seleccionado" : ""}`}
          aria-current={section === "research" ? "page" : undefined}
        >
          <BookIcon />
          <span className="t-texto-xs">{t.nav.research}</span>
        </Link>
      )}
      <button type="button" className="nav-global__acceso" onClick={toggleLocale} lang={locale === "es" ? "en" : "es"}>
        <LanguagesIcon />
        <span className="t-texto-xs">{t.nav.switchLanguage}</span>
      </button>
    </nav>
  );

  return (
    <>
      <a href="#contenido" className="saltar t-etiqueta-s">
        {t.skipLink}
      </a>
      <header className="cabecera">
        <Link href="/" className="t-mano-marca cabecera__marca">
          {t.brand}
        </Link>
        <div className="cabecera__nav">{nav}</div>
      </header>
      <main id="contenido" tabIndex={-1}>
        {children}
      </main>
      <div className="barra-inferior">{nav}</div>

      <Dialog open={pause} onClose={() => setPause(false)} labelledBy="pausa-titulo" className="pausa">
        <p className="t-mano-m pausa__rotulo">{t.pause.label}</p>
        <h2 id="pausa-titulo" className="t-titular-m">
          <Link href="/investigacion" onClick={() => setPause(false)}>
            {t.pause.title}
          </Link>
        </h2>
        <p className="t-texto-m">{t.pause.context}</p>
        <ol className="pausa__hallazgos">
          {t.pause.findings.map((f, i) => (
            <li key={i}>
              <span className="t-mano-m">{String(i + 1).padStart(2, "0")}</span>
              <span className="t-texto-m">{f}</span>
            </li>
          ))}
        </ol>
        <button type="button" className="boton boton--enlace t-enlace pausa__volver" onClick={() => setPause(false)} autoFocus>
          <span className="boton__icono">
            <ArrowLeftIcon />
          </span>
          <span>{t.pause.back}</span>
        </button>
      </Dialog>
    </>
  );
}
