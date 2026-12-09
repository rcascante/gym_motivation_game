import type { Copy } from "@/lib/i18n";

export function PrivacyNotice({ t, ownerName, contact }: { t: Copy; ownerName: string; contact: string }) {
  const fill = (s: string) =>
    s.replaceAll("{owner}", ownerName || t.privacy.unset).replaceAll("{contact}", contact || t.privacy.unset);
  return (
    <details className="privacy" id="privacy">
      <summary>{t.privacy.heading}</summary>
      <div className="privacy__body prose">
        <p>{t.privacy.intro}</p>
        {t.privacy.sections.map((s) => (
          <div key={s.heading}>
            <h3 className="minor-title">{s.heading}</h3>
            <p>{fill(s.body)}</p>
          </div>
        ))}
      </div>
    </details>
  );
}
