"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { useApp } from "./AppProvider";
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon, RotateIcon } from "./Illustrations";
import { ChapterIcon, DiscoveryIcon } from "./Icons";
import { researchLinks } from "@/lib/config";
import { Button, ButtonLink, Carousel, ChapterHeader, Dialog } from "./ui";
import type { Copy, Discovery, MethodCard } from "@/lib/content/types";
import { isActive } from "@/lib/round";
import { CHAPTER_SLUGS, type ChapterSlug } from "@/lib/chapters";


export function ResearchIndex() {
  const { t } = useApp();
  return (
    <div className="indice">
      <div className="indice__intro">
        <h1 className="t-titular-l">{t.research.title}</h1>
        <p className="t-texto-l">{t.research.intro}</p>
      </div>
      <ol className="indice__capitulos">
        {t.research.chapters.map((c) => (
          <li key={c.slug}>
            <Link href={`/investigacion/${c.slug}`} className="tarjeta-capitulo">
              <ChapterIcon slug={c.slug} />
              <span className="tarjeta-capitulo__texto">
                <span className="t-etiqueta-s texto-acento">{c.number}</span>
                <span className="t-titular-xs">{c.title}</span>
                <span className="t-texto-s">{c.description}</span>
              </span>
              <span className="tarjeta-capitulo__flecha texto-acento" aria-hidden="true">
                <ArrowRightIcon />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ChapterFooter({ t, next }: { t: Copy; next: number | null }) {
  return (
    <div className="capitulo__pie">
      {next !== null && (
        <ButtonLink href={`/investigacion/${CHAPTER_SLUGS[next]}`} className="boton--ancho-movil" iconEnd={<ArrowRightIcon />}>
          {t.research.nextChapter(t.research.chapters[next].number, t.research.chapters[next].title)}
        </ButtonLink>
      )}
      <ButtonLink kind="enlace" href="/investigacion">
        {t.research.backToIndex}
      </ButtonLink>
    </div>
  );
}

export function Chapter({ slug }: { slug: ChapterSlug }) {
  const { t } = useApp();
  const i = CHAPTER_SLUGS.indexOf(slug);
  const meta = t.research.chapters[i];
  return (
    <article className={`capitulo capitulo--${slug}`}>
      <ChapterHeader label={`${meta.number} / ${meta.title}`} backLabel={t.research.backToIndex} />
      {slug === "origen" && <Origin t={t} />}
      {slug === "investigacion" && <Method t={t} />}
      {slug === "datos" && <Data t={t} />}
      {slug !== "datos" && <ChapterFooter t={t} next={i + 1} />}
    </article>
  );
}

function Origin({ t }: { t: Copy }) {
  const o = t.research.origin;
  return (
    <>
      <div className="origen__apertura">
        <div className="origen__relato">
          <h1 className="t-titular-l">{o.title}</h1>
          {o.paragraphs.map((p, i) => (
            <p key={i} className="t-texto-l t--escritorio">
              {p}
            </p>
          ))}
        </div>
        <figure className="origen__foto">
          <img className="origen__foto-marco" src="/carteles-recruiting.jpg" alt={o.photoAlt} width={800} height={1059} loading="lazy" />
          <figcaption className="t-mano-m">{o.photoCaption}</figcaption>
        </figure>
      </div>
      <p className="t-mano-display-m texto-acento origen__giro">{o.turningPoint}</p>
      <div className="origen__relato">
        {o.after.map((p, i) => (
          <p key={i} className="t-texto-l t--escritorio">
            {p}
          </p>
        ))}
      </div>
      <p className="t-titular-m t--escritorio origen__pregunta">{o.question}</p>
    </>
  );
}

function MethodCardView({ c, onOpen }: { c: MethodCard; onOpen: () => void }) {
  return (
    <div className="tarjeta-investigacion tarjeta-metodo">
      <div className="tarjeta-metodo__cabeza">
        <p className="t-cifra-xl texto-acento">{c.figure}</p>
        <h3 className="t-titular-s">{c.title}</h3>
      </div>
      <p className="t-texto-m">{c.body}</p>
      <button type="button" className="tarjeta-investigacion__vista" onClick={onOpen} aria-haspopup="dialog" aria-label={c.access}>
        <img src={`/investigacion/${c.artefactKey}.jpg`} alt={c.imageAlt} loading="lazy" />
      </button>
      <Button kind="enlace" className="tarjeta-metodo__acceso" onClick={onOpen} aria-haspopup="dialog">
        {c.access}
      </Button>
    </div>
  );
}

function Viewer({ t, card, onClose }: { t: Copy; card: MethodCard | null; onClose: () => void }) {
  const href = card ? researchLinks[card.artefactKey] : "";
  return (
    <Dialog open={!!card} onClose={onClose} labelledBy="visor-titulo" className="visor">
      {card && (
        <>
          <div className="visor__cabecera">
            <h2 id="visor-titulo" className="t-titular-m">
              {card.artefact}
            </h2>
            <button type="button" className="boton-atras visor__cerrar" onClick={onClose} aria-label={t.research.viewer.close} autoFocus>
              <CloseIcon />
            </button>
          </div>
          <div className="visor__area" style={{ backgroundImage: `url(/investigacion/${card.artefactKey}.jpg)` }}>
            <p className="t-texto-m">{t.research.viewer.message}</p>
            {href ? (
              <a className="boton boton--principal t-boton" href={href} target="_blank" rel="noopener noreferrer">
                <span>{t.research.viewer.requestAccess}</span>
                <span className="boton__icono">
                  <ArrowUpRightIcon />
                </span>
                <span className="sr-only"> {t.research.viewer.newTab}</span>
              </a>
            ) : (
              <button type="button" className="boton boton--principal t-boton" disabled>
                <span>{t.research.viewer.requestAccess}</span>
              </button>
            )}
          </div>
        </>
      )}
    </Dialog>
  );
}

function Method({ t }: { t: Copy }) {
  const m = t.research.method;
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className="capitulo__apertura">
        <h1 className="t-titular-l">{m.title}</h1>
      </div>
      <section className="hipotesis" aria-labelledby="hipotesis-titulo">
        <h2 id="hipotesis-titulo" className="t-etiqueta-m">
          {m.hypothesesTitle}
        </h2>
        <ul className="lista-vinetas t-texto-l t--escritorio">
          {m.hypotheses.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>
      <div className="solo-movil">
        <Carousel items={m.cards} label={m.tabsLabel} tab={(c) => c.tab} active={tab} onChange={setTab} render={(c, i) => <MethodCardView c={c} onOpen={() => setOpen(i)} />} />
      </div>
      <div className="solo-escritorio rejilla-tres">
        {m.cards.map((c, i) => (
          <MethodCardView key={c.tab} c={c} onOpen={() => setOpen(i)} />
        ))}
      </div>
      <p className="t-mano-display-s texto-acento capitulo__reflexion">{m.closing}</p>
      <Viewer t={t} card={open !== null ? m.cards[open] : null} onClose={() => setOpen(null)} />
    </>
  );
}

type InsightLabels = Pick<Copy["research"]["data"], "thoughtLabel" | "foundLabel" | "questionLabel" | "flipToQuestion" | "flipBack">;

/** Detrás del juego / Carta de insight: two stacked faces that flip on the Y axis.
 * Both faces share one grid cell, so the card is as tall as its tallest face and never jumps. */
function InsightCard({ d, index, l }: { d: Discovery; index: number; l: InsightLabels }) {
  const [back, setBack] = useState(false);
  const frontBtn = useRef<HTMLButtonElement>(null);
  const backBtn = useRef<HTMLButtonElement>(null);
  const id = useId();
  const flip = (toBack: boolean) => {
    setBack(toBack);
    // Keep keyboard focus on the action, which sits in the same spot on both faces.
    requestAnimationFrame(() => (toBack ? backBtn : frontBtn).current?.focus({ preventScroll: true }));
  };
  return (
    <div className={`insight${back ? " insight--dorso" : ""}`}>
      <div className="insight__giro">
        <section className="insight__cara tarjeta-investigacion" aria-labelledby={`${id}-t`} inert={back ? true : undefined}>
          <DiscoveryIcon index={index} />
          <h3 id={`${id}-t`} className="t-titular-s">
            {d.title}
          </h3>
          <div className="insight__bloque">
            <p className="t-etiqueta-m insight__etiqueta">{l.thoughtLabel}</p>
            <p className="t-texto-m insight__texto">{d.thought}</p>
          </div>
          <div className="insight__bloque">
            <p className="t-etiqueta-m insight__etiqueta">{l.foundLabel}</p>
            <p className="t-texto-m insight__texto">{d.found}</p>
          </div>
          <Button kind="enlace" className="insight__accion" iconStart={<RotateIcon />} onClick={() => flip(true)} ref={frontBtn}>
            {l.flipToQuestion}
          </Button>
        </section>
        <section className="insight__cara insight__cara--dorso tarjeta-investigacion" aria-labelledby={`${id}-q`} inert={back ? undefined : true}>
          <DiscoveryIcon index={index} />
          <div className="insight__pregunta">
            <p className="t-mano-l texto-acento">{l.questionLabel}</p>
            <p id={`${id}-q`} className="t-titular-s">
              {d.question}
            </p>
          </div>
          <Button kind="enlace" className="insight__accion" iconStart={<RotateIcon />} onClick={() => flip(false)} ref={backBtn}>
            {l.flipBack}
          </Button>
        </section>
      </div>
    </div>
  );
}

function Data({ t }: { t: Copy }) {
  const d = t.research.data;
  const { round, startRound } = useApp();
  const router = useRouter();
  const [tab, setTab] = useState(0);
  return (
    <>
      <div className="capitulo__apertura">
        <h1 className="t-titular-l">{d.title}</h1>
        <p className="t-entradilla capitulo__entradilla">{d.lede}</p>
      </div>
      <div className="solo-movil">
        <Carousel items={d.discoveries} label={d.tabsLabel} tab={(x) => x.tab} active={tab} onChange={setTab} render={(x, i) => <InsightCard d={x} index={i} l={d} />} />
      </div>
      <div className="solo-escritorio rejilla-tres rejilla-insights">
        {d.discoveries.map((x, i) => (
          <InsightCard key={x.tab} d={x} index={i} l={d} />
        ))}
      </div>
      <section className="cierre-rita" aria-labelledby="rita-titulo">
        <h2 id="rita-titulo" className="t-titular-m">
          {d.closingTitle}
        </h2>
        <div className="cierre-rita__mensaje">
          {d.closing.map((p) => (
            <p key={p} className="t-texto-m">
              {p}
            </p>
          ))}
        </div>
        <p className="t-etiqueta-m">{d.invitation}</p>
        <p className="t-mano-firma texto-acento cierre-rita__firma">{d.signature}</p>
        <Button
          onClick={() => {
            if (!isActive(round)) startRound();
            router.push("/jugar");
          }}
        >
          {d.play}
        </Button>
        <p className="t-texto-xs texto-secundario">{d.note}</p>
      </section>
    </>
  );
}
