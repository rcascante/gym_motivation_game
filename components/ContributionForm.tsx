"use client";

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { Copy } from "@/lib/i18n";
import { HMW, HMW_IDS, type HmwId } from "@/lib/challenges";
import { cardsForChallenge, drawCard, getCard } from "@/lib/deck";
import { MAX_IDEA_LENGTH, validateIdeaText, type Locale } from "@/lib/validation";
import { Plate } from "./Plates";

export type Draft = {
  hmw: HmwId | null;
  text: string;
  viewed: string[];
  active: string | null;
  token: string | null; // idempotency token for the current payload
  tokenFor: string | null; // fingerprint of the payload the token belongs to
};

type Status = "idle" | "sending" | "success";
type ErrorKey = keyof Copy["errors"];

const TIMEOUT_MS = 15000;

function newToken(): string {
  // Available in every modern browser on HTTPS (and on localhost).
  return crypto.randomUUID();
}

export function ContributionForm({
  t,
  locale,
  draft,
  setDraft,
  tones,
}: {
  t: Copy;
  locale: Locale;
  draft: Draft;
  setDraft: Dispatch<SetStateAction<Draft>>;
  tones: Record<HmwId, string>;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<ErrorKey | null>(null);
  const [newRound, setNewRound] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const successRef = useRef<HTMLHeadingElement>(null);
  const sending = useRef(false);

  const c = t.contribute;
  const hmw = draft.hmw;
  const activeCard = draft.active ? getCard(draft.active) : undefined;
  const relevant = hmw ? cardsForChallenge(hmw) : [];
  const seenCount = relevant.filter((card) => draft.viewed.includes(card.id)).length;
  const textLength = draft.text.trim().length;
  const liveAtError = draft.text.includes("@");

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  // Switching challenge keeps the text but drops prompts that don't belong to it.
  const selectChallenge = (id: HmwId) => {
    setError(null);
    setNewRound(false);
    setDraft((d) => {
      const viewed = d.viewed.filter((cid) => getCard(cid)?.hmw.includes(id));
      return { ...d, hmw: id, viewed, active: d.active && viewed.includes(d.active) ? d.active : null };
    });
  };

  const nudge = () => {
    if (!hmw) return;
    const { card, newRound: round } = drawCard(hmw, draft.viewed, draft.active);
    setNewRound(round);
    setDraft((d) => ({ ...d, active: card.id, viewed: d.viewed.includes(card.id) ? d.viewed : [...d.viewed, card.id] }));
  };

  const dismiss = () => {
    setNewRound(false);
    setDraft((d) => ({ ...d, active: null }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending.current) return; // no double submissions
    setError(null);

    if (!hmw) return setError("no_challenge");
    const textError = validateIdeaText(draft.text);
    if (textError) return setError(textError);

    // Same payload → same token, so a retry after a timeout can't create a duplicate.
    const payload = {
      hmwId: hmw,
      ideaText: draft.text.trim(),
      viewedPromptIds: draft.viewed,
      activePromptId: draft.active,
      language: locale,
    };
    const fingerprint = JSON.stringify(payload);
    const token = draft.token && draft.tokenFor === fingerprint ? draft.token : newToken();
    setDraft((d) => ({ ...d, token, tokenFor: fingerprint }));

    sending.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch("/api/contributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, submissionToken: token, website: honeypot }),
        signal: controller.signal,
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.status === "created") {
        setStatus("success");
        setNewRound(false);
        setDraft((d) => ({ hmw: d.hmw, text: "", viewed: [], active: null, token: null, tokenFor: null }));
        return;
      }
      const code = typeof body.error === "string" ? body.error : "";
      const known: ErrorKey[] = ["empty", "too_short", "too_long", "at_sign", "rate_limited", "closed", "conflict", "invalid_request", "server"];
      setError(known.includes(code as ErrorKey) ? (code as ErrorKey) : res.status === 403 ? "invalid_request" : "server");
      setStatus("idle");
    } catch {
      setError("network");
      setStatus("idle");
    } finally {
      window.clearTimeout(timer);
      sending.current = false;
    }
  };

  if (status === "success") {
    return (
      <div className="form-panel form-panel--done">
        <h2 id="contribute-title" className="section-title" tabIndex={-1} ref={successRef}>
          {c.successHeading}
        </h2>
        <div className="prose">
          <p>{c.successBody}</p>
        </div>
        <div className="actions">
          <button type="button" className="btn btn--primary" onClick={() => setStatus("idle")}>
            {c.writeAnother}
          </button>
          <a className="btn btn--quiet" href="#challenges" onClick={() => setStatus("idle")}>
            {c.otherChallenge}
          </a>
        </div>
      </div>
    );
  }

  const errorText = error ? t.errors[error] : null;
  const showAtWarning = liveAtError && error !== "at_sign";

  return (
    <form className="form-panel" onSubmit={submit} noValidate aria-busy={status === "sending"}>
      <h2 id="contribute-title" className="section-title">
        {c.heading}
      </h2>
      <p className="lede">{c.lede}</p>

      <fieldset className="picker">
        <legend className="field-label">{c.challengeLegend}</legend>
        <div className="picker__options">
          {HMW_IDS.map((id) => (
            <label key={id} className={`picker__option picker__option--${tones[id]}`}>
              <input type="radio" name="challenge" value={id} checked={hmw === id} onChange={() => selectChallenge(id)} />
              <Plate filled={hmw === id} tone={tones[id]} size={28} />
              <span>
                <span className="picker__num">{String(id).padStart(2, "0")}</span> {t.challenges.items[id].title}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={`question ${hmw ? `question--${tones[hmw]}` : "question--empty"}`} aria-live="polite">
        {hmw ? (
          <>
            <p className="hmw__label">{c.hmwLabel}</p>
            <p className="hmw__text" lang={locale}>
              {HMW[hmw][locale]}
            </p>
          </>
        ) : (
          <p className="question__placeholder">{c.noChallenge}</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="idea" className="field-label">
          {c.ideaLabel}
        </label>
        <p id="idea-hint" className="field-hint">
          {c.ideaHint}
        </p>
        <textarea
          id="idea"
          name="idea"
          rows={7}
          value={draft.text}
          onChange={(e) => {
            const text = e.target.value;
            setDraft((d) => ({ ...d, text }));
            if (error && error !== "network" && error !== "server" && error !== "rate_limited") setError(null);
          }}
          aria-describedby={`idea-hint idea-count${errorText || showAtWarning ? " idea-error" : ""}`}
          aria-invalid={error === "empty" || error === "too_short" || error === "too_long" || error === "at_sign" || liveAtError}
          maxLength={MAX_IDEA_LENGTH + 500}
          spellCheck
        />
        <p id="idea-count" className={`field-count${textLength > MAX_IDEA_LENGTH ? " field-count--over" : ""}`}>
          {c.counter(textLength, MAX_IDEA_LENGTH)}
        </p>
        {showAtWarning && (
          <p id="idea-error" className="field-error" role="alert">
            {t.errors.at_sign}
          </p>
        )}
      </div>

      {hmw && (
        <div className="nudge">
          {activeCard ? (
            <div className={`slip slip--${activeCard.category}`} aria-live="polite">
              <p className="slip__meta">
                <span className="slip__kind">{c.promptFrom}</span>
                <span className="slip__cat">{t.categories[activeCard.category]}</span>
              </p>
              <h3 className="slip__title" lang={locale}>
                {activeCard[locale].title}
              </h3>
              <p className="slip__prompt" lang={locale}>
                {activeCard[locale].prompt}
              </p>
              <p className="slip__progress">{c.promptProgress(seenCount, relevant.length)}</p>
              {newRound && <p className="slip__round">{c.newRound}</p>}
              <div className="slip__actions">
                <button type="button" className="btn btn--small" onClick={nudge}>
                  {c.another}
                </button>
                <button type="button" className="btn btn--small btn--quiet" onClick={dismiss}>
                  {c.dismiss}
                </button>
              </div>
            </div>
          ) : (
            <div className="nudge__closed">
              <button type="button" className="btn btn--outline" onClick={nudge}>
                {c.nudge}
              </button>
              <p className="field-hint">{c.nudgeHint}</p>
            </div>
          )}
        </div>
      )}

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">{c.honeypot}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="before">
        <h3 className="minor-title">{c.beforeHeading}</h3>
        <ul>
          {c.beforeItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a
          href="#privacy"
          onClick={() => {
            const el = document.getElementById("privacy") as HTMLDetailsElement | null;
            if (el) el.open = true;
          }}
        >
          {c.privacyLink}
        </a>
      </div>

      {errorText && !showAtWarning && (
        <p id="idea-error" className="form-error" role="alert">
          {errorText}
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--send" disabled={status === "sending"}>
        {status === "sending" ? c.sending : c.send}
      </button>
    </form>
  );
}
