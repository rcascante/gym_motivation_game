import type { Copy } from "@/lib/content/types";

export function PrivacyNotice({ t, ownerName, contact, onClose }: { t: Copy; ownerName: string; contact: string; onClose: () => void }) {
  const fill = (s: string) =>
    s.replaceAll("{owner}", ownerName || t.privacy.unset).replaceAll("{contact}", contact || t.privacy.unset);
  return (
    <div className="aviso">
      <h2 id="privacidad-titulo" className="t-titular-s">
        {t.privacy.heading}
      </h2>
      <p className="t-texto-m">{t.privacy.intro}</p>
      {t.privacy.sections.map((s) => (
        <section key={s.heading}>
          <h3 className="t-etiqueta-m">{s.heading}</h3>
          <p className="t-texto-s">{fill(s.body)}</p>
        </section>
      ))}
      <button type="button" className="boton boton--secundario t-boton" onClick={onClose} autoFocus>
        {t.privacy.close}
      </button>
    </div>
  );
}
