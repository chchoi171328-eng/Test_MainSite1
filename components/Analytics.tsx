'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
type TagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

// Only report broad sections. Never use a case slug, document title, search
// terms, URL fragment or free-form query string as a measurement dimension.
const sections = new Set([
  '', 'consultation', 'contact', 'fees', 'locations', 'about', 'attorneys', 'guides', 'practice',
  'cases', 'legal-cases', 'legal-forms', 'legal-info', 'news', 'service-areas', 'tools', 'privacy', 'terms',
]);

function pageMetadata(path: string, previous?: string) {
  const section = path.split('/')[1] || '';
  const page = sections.has(section) ? section : 'other';
  const url = new URL('/' + page, window.location.origin);
  const query = new URLSearchParams(window.location.search);
  for (const key of ['gclid', 'gbraid', 'wbraid', 'gad_source', 'gad_campaignid']) {
    const value = query.get(key);
    if (value && /^[a-zA-Z0-9_.~-]{1,512}$/.test(value)) url.searchParams.set(key, value);
  }
  let referrer = previous || '';
  if (!previous && document.referrer) {
    try {
      const source = new URL(document.referrer);
      if (source.protocol === 'https:' || source.protocol === 'http:') referrer = source.origin + '/';
    } catch { /* omit malformed referrers */ }
  }
  return { page_location: url.href, page_title: page || 'home', page_referrer: referrer };
}

export function Analytics() {
  const path = usePathname();
  const last = useRef<{ path: string; url: string } | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!GA_ID || !path || path === last.current?.path) return;
    const w = window as TagWindow;
    w.dataLayer ??= [];
    w.gtag ??= function () { w.dataLayer!.push(arguments); };
    const tag = w.gtag;
    const page = pageMetadata(path, last.current?.url);
    if (!last.current) {
      // Queue restrictions before loading the library or configuring destinations.
      // No consent grants. Retain basic click attribution and conversion measurement.
      tag('consent', 'default', { ad_personalization: 'denied' });
      tag('set', 'allow_ad_personalization_signals', false);
      tag('set', 'allow_google_signals', false);
      tag('js', new Date());
      tag('set', page);
      tag('config', GA_ID, { send_page_view: false });
    } else {
      tag('set', page);
    }
    // Automatic history tracking is off in the Google tag. Route exactly one
    // sanitized view per navigation to Analytics only.
    tag('event', 'page_view', { ...page, send_to: GA_ID });
    last.current = { path, url: page.page_location.split('?')[0] };
    setReady(true);
  }, [path]);

  return ready && GA_ID ? (
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
  ) : null;
}
