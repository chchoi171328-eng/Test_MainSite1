import { NextRequest, NextResponse } from 'next/server';
import redirects from './data/redirects.json';
import { SITE_URL } from './lib/site';

/**
 * 1) 임시 도메인(*.vercel.app) → 정식 도메인 308 (DOMAIN_LAUNCH_BRIEF A-3)
 * 2) 구 사이트(그누보드) URL 301 리디렉션 (지침 13단계)
 *
 * 그누보드 URL은 쿼리스트링(bo_table, wr_id) 기반이라 next.config redirects()로는
 * 매핑 테이블 조회가 어려워 middleware에서 처리한다.
 * 매핑은 data/redirects.json에서 관리 — 추가는 데이터 파일 수정만으로 가능하다.
 */

interface BoardRedirect {
  list: string;
  postDefault: string;
  posts: Record<string, string>;
}

const BOARDS = redirects.boards as unknown as Record<string, BoardRedirect>;
const STATIC = redirects.static as Record<string, string>;
const PRACTICE_LEGACY = redirects.practiceLegacy as Record<string, string>;
const PRECEDENT_LEGACY = redirects.precedentLegacy as Record<string, string>;

export function middleware(request: NextRequest) {
  const { pathname, searchParams, search } = request.nextUrl;
  const isPowerlink = (request.method === 'GET' || request.method === 'HEAD')
    && searchParams.get('n_campaign_type') === '1';

  // 네이버 자동 추적값을 GA4가 읽는 UTM으로 보완한다. 구주소도 최종 페이지에 전달한다.
  function tagPowerlink(url: URL) {
    url.searchParams.set('utm_source', 'naver');
    url.searchParams.set('utm_medium', 'cpc');
    url.searchParams.set('utm_campaign', searchParams.get('utm_campaign') || 'powerlink');
  }

  function redirectLegacy(destination: string) {
    const url = new URL(destination, request.url);
    if (isPowerlink) {
      searchParams.forEach((value, key) => {
        if (key.startsWith('n_') || key.startsWith('utm_') || key === 'NaPm') {
          url.searchParams.append(key, value);
        }
      });
      tagPowerlink(url);
      // 광고별 주소를 공유 캐시에 영구 저장하지 않는다.
      return NextResponse.redirect(url, 307);
    }
    return NextResponse.redirect(url, 301);
  }

  // ── 1. 정식 도메인 강제 ────────────────────────────────────────────────
  // Vercel 프로젝트에서 primary domain을 지정하면 여기까지 오기 전에 처리되지만,
  // 설정이 빠지거나 배포 URL로 직접 들어오는 경우를 대비한 안전망이다.
  // 경로·쿼리를 보존한 308(영구, 메서드 보존)로 넘긴다.
  // 예외: 미리보기 배포(VERCEL_ENV=preview)는 넘기지 않는다 — 브랜치 검수를 배포 URL에서
  // 직접 보기 위함이다. 미리보기 응답에는 Vercel이 X-Robots-Tag: noindex를 붙인다.
  const host = request.headers.get('host') || '';
  const isPreview = process.env.VERCEL_ENV === 'preview';
  if (host.endsWith('.vercel.app') && !isPreview) {
    return NextResponse.redirect(new URL(`${pathname}${search}`, SITE_URL), 308);
  }

  // ── 2. 구판 업무분야 URL → 정본 301 ───────────────────────────────────
  // 정본은 /practice/{분야키} 8종. 구판 [slug] 라우트는 제거했고, 이미 색인되었거나
  // 외부에 걸린 구 경로만 여기서 흡수한다.
  const practiceDestination = PRACTICE_LEGACY[pathname];
  if (practiceDestination) {
    return redirectLegacy(practiceDestination);
  }

  // Search Console에서 확인한, 제목이 주소 뒤에 붙은 링크 하나만 복구한다.
  const prescription = '/guides/real-estate/acquisitive-prescription';
  if (pathname === prescription + encodeURIComponent('점유취득시효') || pathname === prescription + '점유취득시효') {
    return redirectLegacy(prescription);
  }

  // ── 2-1. 구 판례 숫자 ID URL → 새 slug 301 (RESOURCES_STATIC_BRIEF 작업 2) ──
  const precedentMatch = pathname.match(/^\/legal-cases\/(\d+)$/);
  if (precedentMatch) {
    const slug = PRECEDENT_LEGACY[precedentMatch[1]];
    return redirectLegacy(slug ? `/legal-cases/${slug}` : '/legal-cases');
  }

  // ── 3. 구 사이트 URL 301 ──────────────────────────────────────────────
  // 그누보드 게시판 URL: /bbs/board.php?bo_table=...&wr_id=...
  if (pathname === '/bbs/board.php' || pathname.startsWith('/bbs/')) {
    const boTable = searchParams.get('bo_table') || '';
    const wrId = searchParams.get('wr_id') || '';
    const board = BOARDS[boTable];

    let destination: string;
    if (board) {
      destination = wrId ? board.posts[wrId] || board.postDefault : board.list;
    } else {
      // 미확인 게시판 — 게시판 상위 개념이 없어 홈으로 (인벤토리에 없는 잔여 URL 한정)
      destination = '/';
    }
    return redirectLegacy(destination);
  }

  // 구 사이트 정적 페이지 (*.php)
  const staticDestination = STATIC[pathname];
  if (staticDestination) {
    return redirectLegacy(staticDestination);
  }

  const needsCampaignTags = searchParams.get('utm_source') !== 'naver'
    || searchParams.get('utm_medium') !== 'cpc' || !searchParams.get('utm_campaign');
  if (isPowerlink && needsCampaignTags) {
    const url = new URL(request.url);
    tagPowerlink(url);
    return NextResponse.redirect(url, 307);
  }

  return NextResponse.next();
}

export const config = {
  // 도메인 강제가 전 경로에 걸려야 하므로 매처를 넓힌다.
  // 정적 자산과 Next 내부 경로는 리다이렉트할 이유가 없어 제외한다.
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images/|assets/|content-assets/).*)',
  ],
};
