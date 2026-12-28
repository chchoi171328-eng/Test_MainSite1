// Page dimensions come only from the server's published route catalog.
// Never use a form value, document title, arbitrary URL or request ID as a dimension.
type Page = {
  page_location: string;
  page_referrer: string;
  page_title: string;
};

type Context = { page: Page; path: string; source: string };
let current: Context | undefined;
// Classify the first document only. An in-page jump does not change the landing.
export function homeEntry(path: string, search: string, hash: string) {
  if (path !== '/') return undefined;
  if (hash !== '#situations') return 'top';
  return new URLSearchParams(search).get('entry') === 'pt1' ? 'choice_test' : 'choice';
}
let entry: ReturnType<typeof homeEntry>;

function clickParams(search: string) {
  const query = new URLSearchParams(search);
  const result = new URLSearchParams();
  for (const key of ['gclid', 'gbraid', 'wbraid']) {
    const value = query.get(key);
    if (value && /^[A-Za-z0-9_-]{15,512}$/.test(value) && /[a-z]/i.test(value)) {
      result.set(key, value);
    }
  }
  const source = query.get('gad_source');
  if (source && /^\d{1,2}$/.test(source)) result.set('gad_source', source);
  const campaign = query.get('gad_campaignid');
  if (campaign && /^\d{1,15}$/.test(campaign) && !/^01[016789]\d{7,8}$/.test(campaign)) {
    result.set('gad_campaignid', campaign);
  }
  return result.toString();
}

export function pageContext(
  path: string, paths: readonly string[], origin: string, search: string, referrer: string,
): Context {
  const safePath = paths.includes(path) ? path : '/other';
  const url = new URL(safePath, origin);
  url.search = clickParams(search);
  let source = safePath;
  let previous = '';
  if (referrer) {
    try {
      const from = new URL(referrer);
      if (from.origin === origin && paths.includes(from.pathname)) {
        source = from.pathname;
        previous = from.origin + source;
      } else if (from.protocol === 'https:' || from.protocol === 'http:') {
        previous = from.origin + '/';
      }
    } catch { /* A missing or invalid referrer is not a source. */ }
  }
  return {
    path: safePath,
    source,
    page: { page_location: url.href, page_title: safePath, page_referrer: previous },
  };
}

// Only keep the current page and one previous path in memory, never in a cookie.
export function beginPage(path: string, paths: readonly string[]) {
  const { origin, search, hash } = window.location;
  if (!current) entry = homeEntry(path, search, hash);
  const previous = current ? origin + current.path : document.referrer;
  current = pageContext(path, paths, origin, search, previous);
  return current.page;
}

export function eventContext(completed: boolean) {
  if (!current) return {};
  return {
    ...current.page,
    ...(entry ? { home_entry: entry } : {}),
    ...(completed ? { consult_source_page: current.source } : {}),
  };
}
