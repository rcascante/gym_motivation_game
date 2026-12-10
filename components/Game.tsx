"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "./AppProvider";
import { Kettlebell } from "./Illustrations";
import { CardIllustration } from "./Icons";
import { Button, Dialog, Progress } from "./ui";
import { PrivacyNotice } from "./PrivacyNotice";
import { getGoodIntentionsCard, toPlayerCard } from "@/lib/good-intentions-deck";
import {
  close,
  currentCard,
  ideaSaved,
  IDEAS_PER_ROUND,
  nextCard,
  setDraft,
  startWriting,
  tokenFor,
} from "@/lib/round";
import { MAX_IDEA_LENGTH, validateIdeaText } from "@/lib/validation";
import type { Copy } from "@/lib/content/types";

type ErrorKey = keyof Copy["errors"];

function uuid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  // Fallback for older browsers (RFC 4122 v4 shape).
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export function Game({ ownerName, privacyContact }: { ownerName: string; privacyContact: string }) {
  const { t, locale, round, updateRound, startRound, hydrated } = useApp();
  const [error, setError] = useState<ErrorKey | null>(null);
  const [sending, setSending] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [announce, setAnnounce] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const firstRender = useRef(true);

  // Landing on /jugar with no round (or a finished one shown later) starts a fresh round.
  useEffect(() => {
    if (hydrated && !round) startRound();
  }, [hydrated, round, startRound]);

  // Move focus to the new state's heading (or the field) after each step change.
  const step = round?.step;
  const index = round?.index;
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (step === "write") field.current?.focus();
    else heading.current?.focus();
  }, [step, index]);

  if (!round) return <div className="juego juego--cargando" aria-busy="true" />;

  const id = currentCard(round);
  const card = toPlayerCard(getGoodIntentionsCard(id)!, locale);
  const number = id.slice(3);
  const draft = round.drafts[id] ?? "";

  const send = async () => {
    const problem = validateIdeaText(draft);
    if (problem) {
      setError(problem);
      field.current?.focus();
      return;
    }
    const { round: withToken, token } = tokenFor(round, uuid);
    updateRound(() => withToken);
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/contributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardId: id, ideaText: draft, viewedCardIds: round.viewed, language: locale, submissionToken: token, website: "" }),
      });
      const body = (await res.json().catch(() => ({}))) as { status?: string; error?: string };
      if (res.ok && body.status === "created") {
        const n = Math.min(IDEAS_PER_ROUND, round.ideas + 1);
        updateRound(ideaSaved);
        setAnnounce(t.game.savedAnnouncement(n));
      } else {
        const key = (body.error ?? "server") as ErrorKey;
        setError(key in t.errors ? key : "server");
      }
    } catch {
      setError("network");
    } finally {
      setSending(false);
    }
  };

  const other = () => {
    setError(null);
    updateRound(nextCard);
  };

  const playAgain = () => {
    setError(null);
    startRound();
  };

  const turnTitle = (
    <h1 className="t-titular-m juego__titulo" ref={heading} tabIndex={-1}>
      {t.game.yourTurn}
    </h1>
  );
  const progress = <Progress ideas={round.ideas} label={t.game.ideas} srLabel={t.game.progress(round.ideas)} />;

  let content: React.ReactNode;
  let actions: React.ReactNode;

  if (round.step === "turn") {
    content = (
      <article className="carta carta--reto" aria-labelledby="carta-titulo">
        <CardNumbers n={number} label={t.game.cardNumber(number)} />
        <div className="carta__motivo">
          <CardIllustration id={id} />
          <p className="t-mano-l texto-acento">{t.game.imagine}</p>
        </div>
        <div className="carta__enunciado">
          <h2 id="carta-titulo" className="t-titular-s">
            {card.title}
          </h2>
          <p className="t-texto-m">{card.prompt}</p>
        </div>
        <p className="t-texto-s texto-acento carta__libertad">{card.freedom}</p>
      </article>
    );
    actions = (
      <>
        <Button kind="secundario" onClick={other}>
          {t.game.anotherCard}
        </Button>
        <Button onClick={() => updateRound(startWriting)}>{t.game.haveIdea}</Button>
      </>
    );
  } else if (round.step === "write") {
    const empty = draft.trim().length === 0;
    content = (
      <article className="carta carta--escribir" aria-labelledby="carta-titulo">
        <CardNumbers n={number} label={t.game.cardNumber(number)} />
        <div className="carta__recordatorio">
          <h2 id="carta-titulo" className="t-etiqueta-m texto-acento">
            {card.title}
          </h2>
          <p className="t-texto-s">{card.prompt}</p>
        </div>
        <form
          className={`campo${error ? " campo--error" : ""}`}
          onSubmit={(e) => {
            e.preventDefault();
            if (!sending) void send();
          }}
          id="form-idea"
        >
          <label htmlFor="idea" className="t-etiqueta-m">
            {t.game.yourIdea}
          </label>
          <textarea
            id="idea"
            ref={field}
            className="campo__area t-texto-m"
            value={draft}
            placeholder={t.game.hint}
            maxLength={MAX_IDEA_LENGTH + 200}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "idea-error" : undefined}
            onChange={(e) => {
              const v = e.target.value;
              updateRound((r) => setDraft(r, v));
              if (error) setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                if (!sending) void send();
              }
            }}
          />
          {/* Honeypot: hidden from people, bots fill it in. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
          {error && (
            <p id="idea-error" className="t-texto-s campo__error" role="alert">
              {t.errors[error]}
            </p>
          )}
          <button type="button" className="t-texto-xs campo__privacidad" onClick={() => setPrivacy(true)} aria-haspopup="dialog">
            {t.game.privacyLink}
          </button>
        </form>
      </article>
    );
    actions = (
      <>
        <Button kind="secundario" onClick={other} disabled={sending}>
          {t.game.anotherCard}
        </Button>
        <button type="submit" form="form-idea" className="boton boton--principal t-boton" disabled={empty || sending} aria-disabled={empty || sending}>
          <span>{sending ? t.game.sending : t.game.send}</span>
        </button>
      </>
    );
  } else if (round.step === "saved") {
    const full = round.ideas >= IDEAS_PER_ROUND;
    content = (
      <article className="carta carta--centrada" aria-labelledby="guardada-titulo">
        <div className="carta__grupo">
          <p className="t-mano-l texto-acento">{card.acceptHeading}</p>
          <CardIllustration id={id} size={98} />
        </div>
        <div className="carta__grupo">
          <h1 id="guardada-titulo" className="t-carta-titulo" ref={heading} tabIndex={-1}>
            {card.acceptMessage}
          </h1>
          <p className="t-cifra-xl texto-acento">
            {round.ideas}/{IDEAS_PER_ROUND}
          </p>
          <p className="t-texto-m">{card.counterLabel}</p>
        </div>
      </article>
    );
    actions = full ? (
      <Button onClick={playAgain}>{t.game.playAgain}</Button>
    ) : (
      <>
        <Button kind="enlace" onClick={() => updateRound((r) => close(r, "voluntary"))}>
          {t.game.enoughForToday}
        </Button>
        <Button onClick={() => updateRound(nextCard)}>{t.game.nextCard}</Button>
      </>
    );
  } else {
    content = (
      <article className="carta carta--centrada" aria-labelledby="cierre-titulo">
        <div className="carta__grupo">
          <Kettlebell />
          <h1 id="cierre-titulo" className="t-titular-m" ref={heading} tabIndex={-1}>
            {t.game.closingTitle}
          </h1>
          <p className="t-texto-m">{t.game.closingMessage}</p>
        </div>
        <p className="t-mano-firma texto-acento">{t.home.signature}</p>
      </article>
    );
    actions = <Button onClick={playAgain}>{t.game.playAgain}</Button>;
  }

  const showTurn = round.step === "turn" || round.step === "write";
  const showProgress = round.step !== "closed";

  return (
    <div className={`juego juego--${round.step}`}>
      <div className="juego__columna">
        {showProgress && (
          <div className={`juego__cabeza${showTurn ? "" : " juego__cabeza--solo-progreso"}`}>
            {showTurn && turnTitle}
            {progress}
          </div>
        )}
        <div className="juego__mesa" key={`${round.step}-${id}`}>
          {content}
        </div>
        <div className="juego__acciones">{actions}</div>
      </div>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      <Dialog open={privacy} onClose={() => setPrivacy(false)} labelledBy="privacidad-titulo" className="privacidad">
        <PrivacyNotice t={t} ownerName={ownerName} contact={privacyContact} onClose={() => setPrivacy(false)} />
      </Dialog>
    </div>
  );
}

function CardNumbers({ n, label }: { n: string; label: string }) {
  return (
    <>
      <span className="t-carta-numero carta__numero" aria-label={label}>
        {n}
      </span>
      <span className="t-carta-numero carta__numero carta__numero--inferior" aria-hidden="true">
        {n}
      </span>
    </>
  );
}

