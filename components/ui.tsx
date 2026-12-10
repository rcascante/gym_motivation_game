"use client";

// Reusable components mirroring Figma «Componentes»: Global / Botón, Juego / Progreso,
// Global / Cabecera, Detrás del juego / Cabecera de capítulo, Pestaña, and a dialog shell.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { IDEAS_PER_ROUND } from "@/lib/round";
import { ArrowLeftIcon } from "./Illustrations";

type ButtonKind = "principal" | "secundario" | "enlace";

type IconSlots = { iconStart?: React.ReactNode; iconEnd?: React.ReactNode };
const cls = (kind: ButtonKind, className: string) => `boton boton--${kind} ${kind === "enlace" ? "t-enlace" : "t-boton"} ${className}`;
const withIcons = (children: React.ReactNode, { iconStart, iconEnd }: IconSlots) => (
  <>
    {iconStart && <span className="boton__icono">{iconStart}</span>}
    <span>{children}</span>
    {iconEnd && <span className="boton__icono">{iconEnd}</span>}
  </>
);

/** Global / Botón. Width (hug/fill) is decided by the container, not by the button. */
export function Button({
  kind = "principal",
  className = "",
  iconStart,
  iconEnd,
  children,
  ...props
}: { kind?: ButtonKind } & IconSlots & React.ComponentPropsWithRef<"button">) {
  return (
    <button type="button" className={cls(kind, className)} {...props}>
      {withIcons(children, { iconStart, iconEnd })}
    </button>
  );
}

export function ButtonLink({
  kind = "principal",
  className = "",
  iconStart,
  iconEnd,
  children,
  ...props
}: { kind?: ButtonKind } & IconSlots & React.ComponentProps<typeof Link>) {
  return (
    <Link className={cls(kind, className)} {...props}>
      {withIcons(children, { iconStart, iconEnd })}
    </Link>
  );
}

/** Five marks, one per idea sent; the label repeats the count for screen readers. */
export function Progress({ ideas, label, srLabel }: { ideas: number; label: string; srLabel: string }) {
  return (
    <p className="progreso">
      <span className="progreso__marcas" aria-hidden="true">
        {Array.from({ length: IDEAS_PER_ROUND }, (_, i) => (
          <span key={i} className={`progreso__marca${i < ideas ? " progreso__marca--activa" : ""}`} />
        ))}
      </span>
      <span className="t-etiqueta-s progreso__contador" aria-hidden="true">
        {ideas}/{IDEAS_PER_ROUND}
      </span>
      <span className="t-texto-s" aria-hidden="true">
        {label}
      </span>
      <span className="sr-only">{srLabel}</span>
    </p>
  );
}

/** Whole row goes back to the previous page (browser history), or to the index when there is none. */
export function ChapterHeader({ label, backLabel }: { label: string; backLabel: string }) {
  const router = useRouter();
  return (
    <a
      href="/investigacion"
      className="cabecera-capitulo"
      onClick={(e) => {
        if (window.history.length > 1) {
          e.preventDefault();
          router.back();
        }
      }}
    >
      <span className="boton-atras" aria-hidden="true">
        <ArrowLeftIcon />
      </span>
      <span className="t-mano-l cabecera-capitulo__nombre">
        <span className="sr-only">{backLabel}: </span>
        {label}
      </span>
    </a>
  );
}

/** Horizontal navigation for the carousels: tabs + a scroll-snapping track. */
export function Carousel<T>({
  items,
  label,
  tab,
  render,
  active,
  onChange,
}: {
  items: T[];
  label: string;
  /** Short name of each item; names the position marks for assistive tech. */
  tab: (item: T) => string;
  render: (item: T, i: number) => React.ReactNode;
  active: number;
  onChange: (i: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const fromScroll = useRef(false);

  useEffect(() => {
    if (fromScroll.current) {
      fromScroll.current = false;
      return;
    }
    const t = track.current;
    const el = t?.children[active] as HTMLElement | undefined;
    if (el && t) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      t.scrollTo({ left: el.offsetLeft - t.offsetLeft, behavior: reduce ? "auto" : "smooth" });
    }
  }, [active]);

  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const first = t.children[0] as HTMLElement | undefined;
    const step = (first?.offsetWidth ?? 1) + parseFloat(getComputedStyle(t).columnGap || "0");
    const i = Math.round(t.scrollLeft / step);
    if (i !== active && i >= 0 && i < items.length) {
      fromScroll.current = true;
      onChange(i);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    onChange(Math.min(items.length - 1, Math.max(0, active + (e.key === "ArrowRight" ? 1 : -1))));
  };

  return (
    <div className="carrusel" role="region" aria-roledescription="carrusel" aria-label={label}>
      <div className="carrusel__pista" ref={track} onScroll={onScroll} onKeyDown={onKey} tabIndex={0}>
        {items.map((item, i) => (
          <div
            key={i}
            className="carrusel__panel"
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${tab(item)} · ${i + 1}/${items.length}`}
            inert={i !== active ? true : undefined}
          >
            {render(item, i)}
          </div>
        ))}
      </div>
      <div className="carrusel__posicion">
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            className={`carrusel__marca${i === active ? " carrusel__marca--activa" : ""}`}
            aria-label={tab(item)}
            aria-current={i === active ? "true" : undefined}
            onClick={() => onChange(i)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Native <dialog> with focus trapping by the browser; Escape closes. */
export function Dialog({
  open,
  onClose,
  labelledBy,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`dialogo ${className}`}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
