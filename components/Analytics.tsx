'use client';

import { beginPage } from '../lib/analytics-page';
import { onPublicLinkClick, trackEvent } from '../lib/analytics';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
type TagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function Analytics({ paths }: { paths: string[] }) {
  const path = usePathname();
  const last = useRef<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    document.addEventListener('click', onPublicLinkClick, true);
    return () => document.removeEventListener('click', onPublicLinkClick, true);
  }, []);

  useEffect(() => {
    if (!GA_ID || !path || path === last.current) return;
    const w = window as TagWindow;
    w.dataLayer ??= [];
    w.gtag ??= function () { w.dataLayer!.push(arguments); };
    const tag = w.gtag;
    const page = beginPage(path, paths);
    if (!last.current) {
      // Queue restrictions before loading the library or configuring destinations.
      // No consent grants. Retain basic click attribution and conversion measurement.
      tag('consent', 'default', { ad_personalization: 'denied' });
      tag('set', 'allow_ad_personalization_signals', false);
      tag('set', 'allow_google_signals', false);
      tag('js', new Date());
      tag('config', GA_ID, { send_page_view: false, ...page });
    } else {
      tag('config', GA_ID, { update: true, send_page_view: false, ...page });
    }
    // Automatic history tracking is off in the Google tag. Route exactly one
    // sanitized view per navigation to Analytics only.
    trackEvent('page_view');
    if (path === '/consultation') trackEvent('consultation_view');
    last.current = path;
    setReady(true);
  }, [path, paths]);

  return ready && GA_ID ? (
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" referrerPolicy="strict-origin" />
  ) : null;
}
