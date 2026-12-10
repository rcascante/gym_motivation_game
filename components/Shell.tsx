"use client";

// Global / Cabecera + Juego / Navegación global (móvil: barra inferior; escritorio: cabecera)
// + Investigación · Pausa de la partida (opens from the game, keeps the round).

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppProvider";
import { BookIcon, HomeIcon, LanguagesIcon } from "./Illustrations";

export function Shell({ children }: { children: React.ReactNode }) {
  const { t, toggleLocale, locale } = useApp();
  const path = usePathname();
  const section = path === "/" ? "home" : path.startsWith("/investigacion") ? "research" : null;

  const nav = (
    <nav className="nav-global" aria-label={t.nav.label}>
      <Link href="/" className={`nav-global__acceso${section === "home" ? " nav-global__acceso--seleccionado" : ""}`} aria-current={section === "home" ? "page" : undefined}>
        <HomeIcon />
        <span className="t-texto-xs">{t.nav.home}</span>
      </Link>
      <Link
        href="/investigacion"
        className={`nav-global__acceso${section === "research" ? " nav-global__acceso--seleccionado" : ""}`}
        aria-current={section === "research" ? "page" : undefined}
      >
        <BookIcon />
        <span className="t-texto-xs">{t.nav.research}</span>
      </Link>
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

    </>
  );
}
