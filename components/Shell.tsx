"use client";

// Global / Cabecera + Juego / Navegación global (móvil: barra inferior; escritorio: cabecera)
// + Investigación · Pausa de la partida (opens from the game, keeps the round).

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { useApp } from "./AppProvider";
import { BookIcon, HomeIcon, LanguagesIcon } from "./Icons";

type Section = "home" | "research" | null;

/** Path of the first render. The page entrance only plays after a client navigation,
 * never on first load (the home has its own welcome). */
let firstPath: string | null = null;
let hasNavigated = false;

function NavGlobal({ section }: { section: Section }) {
  const { t, toggleLocale, locale } = useApp();
  const ref = useRef<HTMLElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    const place = () => {
      const el = nav.querySelector<HTMLElement>('[aria-current="page"]');
      const m = marker.current;
      if (!m) return;
      if (!el || !el.offsetWidth) {
        m.dataset.visible = "false";
        return;
      }
      m.style.width = `${el.offsetWidth}px`;
      m.style.transform = `translateX(${el.offsetLeft}px)`;
      m.dataset.visible = "true";
    };
    place();
    const raf = requestAnimationFrame(() => setReady(true));
    const ro = new ResizeObserver(place);
    ro.observe(nav);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [section]);

  const item = (s: Section) => `nav-global__acceso${section === s ? " nav-global__acceso--seleccionado" : ""}`;
  return (
    <nav ref={ref} className={`nav-global${ready ? " nav-global--lista" : ""}`} aria-label={t.nav.label}>
      <span ref={marker} className="nav-global__indicador" aria-hidden="true" />
      <Link href="/" className={item("home")} aria-current={section === "home" ? "page" : undefined}>
        <HomeIcon />
        <span className="t-texto-xs">{t.nav.home}</span>
      </Link>
      <Link href="/investigacion" className={item("research")} aria-current={section === "research" ? "page" : undefined}>
        <BookIcon />
        <span className="t-texto-xs">{t.nav.research}</span>
      </Link>
      <button type="button" className="nav-global__acceso" onClick={toggleLocale} lang={locale === "es" ? "en" : "es"}>
        <LanguagesIcon />
        <span className="t-texto-xs">{t.nav.switchLanguage}</span>
      </button>
    </nav>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const { t } = useApp();
  const path = usePathname();
  const section: Section = path === "/" ? "home" : path.startsWith("/investigacion") ? "research" : null;

  // Client only: on the server every request is a first load.
  if (typeof window !== "undefined") {
    if (firstPath === null) firstPath = path;
    if (path !== firstPath) hasNavigated = true;
  }

  return (
    <>
      <a href="#contenido" className="saltar t-etiqueta-s">
        {t.skipLink}
      </a>
      <header className="cabecera">
        <Link href="/" className="t-mano-marca cabecera__marca">
          {t.brand}
        </Link>
        <div className="cabecera__nav">
          <NavGlobal section={section} />
        </div>
      </header>
      <main id="contenido" tabIndex={-1}>
        <div key={path} className={typeof window !== "undefined" && hasNavigated ? "pagina pagina--entra" : "pagina"}>
          {children}
        </div>
      </main>
      <div className="barra-inferior">
        <NavGlobal section={section} />
      </div>
    </>
  );
}
