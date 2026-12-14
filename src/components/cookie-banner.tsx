import { useEffect, useId, useState } from "react";
import {
  COOKIE_CONSENT_OPEN,
  readCookieConsent,
  writeCookieConsent,
} from "@/lib/cookie-consent";
import { cn } from "@/lib/utils";

export function CookieBanner() {
  const titleId = useId();
  const [visible, setVisible] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = readCookieConsent();
    if (!saved) setVisible(true);
    else {
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
    }

    const reopen = () => {
      const current = readCookieConsent();
      setAnalytics(current?.analytics ?? false);
      setMarketing(current?.marketing ?? false);
      setCustom(true);
      setVisible(true);
    };
    window.addEventListener(COOKIE_CONSENT_OPEN, reopen);
    return () => window.removeEventListener(COOKIE_CONSENT_OPEN, reopen);
  }, []);

  function save(next: { analytics: boolean; marketing: boolean }) {
    writeCookieConsent(next);
    setAnalytics(next.analytics);
    setMarketing(next.marketing);
    setCustom(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-20 z-50 px-4 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-md sm:px-0">
      <section
        role="dialog"
        aria-labelledby={titleId}
        aria-label="Consenso cookie"
        className="rounded-xl border border-border bg-paper p-5 text-fg shadow-[0_16px_40px_rgba(12,18,36,0.16)]"
      >
        <p
          id={titleId}
          className="text-xs font-medium tracking-[0.18em] uppercase text-primary"
        >
          Cookie
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Usiamo i cookie tecnici, sempre attivi, per far funzionare il sito e
          ricordare questa scelta. Statistiche e marketing restano spenti se li
          rifiutate. Potete cambiare idea in qualsiasi momento.
        </p>

        {custom ? (
          <ul className="mt-4 space-y-3">
            <Preference
              title="Necessari"
              detail="Funzionamento del sito e memorizzazione del consenso."
              checked
              disabled
            />
            <Preference
              title="Statistiche"
              detail="Visite aggregate. Non partono senza il vostro consenso."
              checked={analytics}
              onChange={setAnalytics}
            />
            <Preference
              title="Marketing"
              detail="Misurazione pubblicitaria. Spenti finché non li accettate."
              checked={marketing}
              onChange={setMarketing}
            />
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => save({ analytics: true, marketing: true })}
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-fg hover:opacity-90"
          >
            Accetta
          </button>
          <button
            type="button"
            onClick={() => save({ analytics: false, marketing: false })}
            className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-transparent px-4 text-sm font-medium text-fg hover:bg-surface"
          >
            Rifiuta
          </button>
          {custom ? (
            <button
              type="button"
              onClick={() => save({ analytics, marketing })}
              className="inline-flex h-10 items-center justify-center rounded-md px-3 text-sm font-medium text-primary hover:opacity-80"
            >
              Salva
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCustom(true)}
              className="inline-flex h-10 items-center justify-center rounded-md px-3 text-sm font-medium text-primary hover:opacity-80"
            >
              Personalizza
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function Preference({
  title,
  detail,
  checked,
  disabled = false,
  onChange,
}: {
  title: string;
  detail: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <li className="flex items-center justify-between gap-4">
      <span>
        <span className="block text-sm font-medium">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-muted">{detail}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-primary" : "bg-border",
          disabled && "cursor-not-allowed opacity-70",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-5 rounded-full bg-paper transition-transform",
            checked && "translate-x-5",
          )}
        />
      </button>
    </li>
  );
}
