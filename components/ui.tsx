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
}: { kind?: ButtonKind } & IconSlots & React.ButtonHTMLAttributes<HTMLButtonElement>) {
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
  tab: (item: T) => string;
  render: (item: T, i: number) => React.ReactNode;
  active: number;
  onChange: (i: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pid = label.normalize("NFD").replace(/[^\w]+/g, "-").toLowerCase();
  const fromScroll = useRef(false);

  useEffect(() => {
    if (fromScroll.current) {
      fromScroll.current = false;
      return;
    }
    const el = track.current?.children[active] as HTMLElement | undefined;
    if (el && track.current) track.current.scrollTo({ left: el.offsetLeft - track.current.offsetLeft, behavior: "smooth" });
  }, [active]);

  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const w = (t.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
    const i = Math.round(t.scrollLeft / w);
    if (i !== active && i >= 0 && i < items.length) {
      fromScroll.current = true;
      onChange(i);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
    onChange(next);
    (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <div className="carrusel">
      <div className="pestanas" role="tablist" aria-label={label} style={{ "--n": items.length, "--i": active } as React.CSSProperties}>
        <span className="pestanas__indicador" aria-hidden="true" />
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            id={`${pid}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${pid}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className={`pestana t-texto-m${i === active ? " pestana--seleccionada" : ""}`}
            onClick={() => onChange(i)}
            onKeyDown={onKey}
          >
            {tab(item)}
          </button>
        ))}
      </div>
      <div className="carrusel__pista" ref={track} onScroll={onScroll} tabIndex={0} aria-label={label}>
        {items.map((item, i) => (
          <div key={i} className="carrusel__panel" role="tabpanel" id={`${pid}-panel-${i}`} aria-labelledby={`${pid}-tab-${i}`} inert={i !== active ? true : undefined}>
            {render(item, i)}
          </div>
        ))}
      </div>
      <div className="carrusel__posicion" aria-hidden="true">
        {items.map((_, i) => (
          <span key={i} className={i === active ? "activa" : ""} />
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
