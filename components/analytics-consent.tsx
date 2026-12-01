"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Button } from "@/components/ui/button";

type Consent = "granted" | "denied";

const CONSENT_KEY = "optipix-cookie-consent";
const OPEN_SETTINGS_EVENT = "optipix:cookie-settings";

function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

// Google Analytics and Tag Manager load only after the visitor accepts.
export function AnalyticsConsent() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    setConsent(stored);
    setShowBanner(stored === null);
    const open = () => setShowBanner(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  const choose = (choice: Consent) => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {}
    // Scripts already running can't be unloaded, so withdrawing consent reloads the page without them
    if (consent === "granted" && choice === "denied") return window.location.reload();
    setConsent(choice);
    setShowBanner(false);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TMC56XQ6');`}
          </Script>
          <Script src="https://www.googletagmanager.com/gtag/js?id=G-YVS6XZS3FF" strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-YVS6XZS3FF');`}
          </Script>
        </>
      )}

      {showBanner && (
        <div
          role="dialog"
          aria-labelledby="cookie-title"
          className="fixed inset-x-4 bottom-4 z-50 rounded-xl border bg-card p-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:left-4 sm:right-auto sm:max-w-sm"
        >
          <h2 id="cookie-title" className="text-sm font-medium">Cookies</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            We&apos;d like to use Google Analytics cookies to see how the site is used. Your images are never part of this.{" "}
            <Link href="/privacy" className="text-foreground underline underline-offset-4">Privacy policy</Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" onClick={() => choose("denied")}>Decline</Button>
            <Button variant="outline" size="sm" onClick={() => choose("granted")}>Accept</Button>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}>
      Cookie settings
    </button>
  );
}
