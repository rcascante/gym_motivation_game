"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { COPY, DEFAULT_LOCALE } from "@/lib/i18n";
import { HMW, HMW_IDS, type HmwId } from "@/lib/challenges";
import type { Locale } from "@/lib/validation";
import { PlateChart, Plate } from "./Plates";
import { ContributionForm, type Draft } from "./ContributionForm";
import { PrivacyNotice } from "./PrivacyNotice";

const TONE: Record<HmwId, string> = { 1: "red", 2: "blue", 3: "yellow" };
const LOCALE_KEY = "bc-locale";
const DRAFT_KEY = "bc-draft";

const EMPTY_DRAFT: Draft = { hmw: null, text: "", viewed: [], active: null, token: null, tokenFor: null };

function readDraft(): Draft {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return EMPTY_DRAFT;
    const d = JSON.parse(raw);
    if (!d || typeof d !== "object") return EMPTY_DRAFT;
    return {
      hmw: d.hmw === 1 || d.hmw === 2 || d.hmw === 3 ? d.hmw : null,
      text: typeof d.text === "string" ? d.text.slice(0, 5000) : "",
      viewed: Array.isArray(d.viewed) ? d.viewed.filter((x: unknown) => typeof x === "string") : [],
      active: typeof d.active === "string" ? d.active : null,
      token: typeof d.token === "string" ? d.token : null,
      tokenFor: typeof d.tokenFor === "string" ? d.tokenFor : null,
    };
  } catch {
    return EMPTY_DRAFT;
  }
}

export function Experience({ ownerName, privacyContact }: { ownerName: string; privacyContact: string }) {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [hydrated, setHydrated] = useState(false);
  const formRef = useRef<HTMLElement>(null);
  const t = COPY[locale];

  // Restore language (URL ?lang= wins, then saved choice) and any unsent draft.
  useEffect(() => {
    let initial: Locale = DEFAULT_LOCALE;
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      const saved = localStorage.getItem(LOCALE_KEY);
      if (param === "es" || param === "en") initial = param;
      else if (saved === "es" || saved === "en") initial = saved;
    } catch {
      /* storage unavailable: stay on the default */
    }
    setLocale(initial);
    setDraft(readDraft());
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = COPY[locale].meta.title;
  }, [locale]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* ignore */
    }
  }, [draft, hydrated]);

  const switchLocale = (next: Locale) => {
    setLocale(next);
    try {
      localStorage.setItem(LOCALE_KEY, next);
    } catch {
      /* ignore */
    }
  };

  const chooseChallenge = useCallback((hmw: HmwId) => {
    setDraft((d) => (d.hmw === hmw ? d : { ...d, hmw }));
    formRef.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    // Intentional focus: the visitor asked to answer this challenge.
    window.setTimeout(() => document.getElementById("idea")?.focus({ preventScroll: true }), 50);
  }, []);

  const owner = ownerName || "Rita";

  return (
    <>
      <a className="skip-link" href="#challenges">
        {t.skipLink}
      </a>

      <header className="masthead">
        <p className="wordmark">Brainstorm &amp; Chill</p>
        <div className="lang" role="group" aria-label={t.langGroup}>
          {(["en", "es"] as const).map((l) => (
            <button
              key={l}
              type="button"
              className="lang__btn"
              lang={l}
              aria-pressed={locale === l}
              aria-label={COPY[l].langSwitchTo[l]}
              onClick={() => switchLocale(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main>
        {/* A. Introduction */}
        <section className="intro" aria-labelledby="intro-title">
          <h1 id="intro-title" className="intro__headline">
            {t.intro.headline}
          </h1>
          <div className="intro__body">
            <PlateChart
              title={t.intro.chartTitle}
              rows={t.intro.rows}
              tone="red"
              ofWord={t.chart.of}
              summary={t.chart.summary(t.intro.rows)}
              animate
            />
            <div className="prose">
              {t.intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="actions">
              <a className="btn btn--primary" href="#challenges">
                {t.intro.ctaChallenges}
              </a>
              <a className="btn btn--quiet" href="#research">
                {t.intro.ctaResearch}
              </a>
            </div>
          </div>
        </section>

        {/* B. Research story */}
        <section id="research" className="research" aria-labelledby="research-title">
          <h2 id="research-title" className="section-title">
            {t.research.heading}
          </h2>
          <p className="lede">{t.research.lede}</p>

          <div className="method">
            <h3 className="minor-title">{t.research.methodHeading}</h3>
            <div className="prose">
              {t.research.method.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <aside className="caveat" aria-labelledby="caveat-title">
              <h3 id="caveat-title" className="caveat__title">
                {t.research.caveatHeading}
              </h3>
              <p>{t.research.caveat}</p>
              <ul className="key" aria-label={t.research.caveatHeading}>
                <li className="note note--observed">{t.research.labels.observed}</li>
                <li className="note note--interpretation">{t.research.labels.interpretation}</li>
                <li className="note note--open">{t.research.labels.open}</li>
              </ul>
            </aside>
          </div>

          {t.research.chapters.map((ch) => (
            <article className={`chapter chapter--${TONE[ch.hmw]}`} key={ch.hmw} aria-labelledby={`chapter-${ch.hmw}`}>
              <div className="chapter__head">
                <span className="numeral" aria-hidden="true">
                  {String(ch.hmw).padStart(2, "0")}
                </span>
                <h3 id={`chapter-${ch.hmw}`} className="chapter__title">
                  {ch.title}
                </h3>
              </div>
              <PlateChart
                title={ch.chartTitle}
                rows={ch.rows}
                tone={TONE[ch.hmw]}
                ofWord={t.chart.of}
                summary={t.chart.summary(ch.rows)}
              />
              <div className="note note--observed">
                <h4 className="note__label">{t.research.labels.observed}</h4>
                {ch.observed.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="note note--interpretation">
                <h4 className="note__label">{t.research.labels.interpretation}</h4>
                <p>{ch.interpretation}</p>
              </div>
              <div className="note note--open">
                <h4 className="note__label">{t.research.labels.open}</h4>
                <p>{ch.open}</p>
              </div>
            </article>
          ))}

          <p className="bridge">{t.research.bridge}</p>
        </section>

        {/* C. Design challenges */}
        <section id="challenges" className="challenges" aria-labelledby="challenges-title" tabIndex={-1}>
          <h2 id="challenges-title" className="section-title">
            {t.challenges.heading}
          </h2>
          <div className="prose prose--lede">
            {t.challenges.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ol className="challenge-list">
            {HMW_IDS.map((id) => (
              <li key={id} className={`challenge challenge--${TONE[id]}`}>
                <div className="challenge__head">
                  <Plate filled tone={TONE[id]} size={44} />
                  <p className="challenge__num">
                    {t.challenges.challengeWord} {String(id).padStart(2, "0")}
                  </p>
                </div>
                <h3 className="challenge__title">{t.challenges.items[id].title}</h3>
                <p className="challenge__why">{t.challenges.items[id].why}</p>
                <blockquote className="hmw" lang={locale}>
                  <p className="hmw__label">{t.challenges.hmwLabel}</p>
                  <p className="hmw__text">{HMW[id][locale]}</p>
                </blockquote>
                <button type="button" className="btn btn--primary" onClick={() => chooseChallenge(id)}>
                  {t.challenges.cta}
                  <span className="sr-only">: {t.challenges.items[id].title}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        {/* D. Contribution */}
        <section id="contribute" className="contribute" aria-labelledby="contribute-title" ref={formRef}>
          <ContributionForm t={t} locale={locale} draft={draft} setDraft={setDraft} tones={TONE} />
        </section>
      </main>

      <footer className="colophon">
        <div className="prose">
          <p>{t.footer.about.replace("{owner}", owner)}</p>
          <p className="colophon__small">{t.footer.method}</p>
        </div>
        <PrivacyNotice t={t} ownerName={ownerName} contact={privacyContact} />
      </footer>
    </>
  );
}
