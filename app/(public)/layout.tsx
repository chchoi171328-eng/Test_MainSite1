import sitemap from '../sitemap';
import { FIELDS, getAllGuides, canIndexGuide } from '../../lib/content';
import React from 'react';
import { Navigation } from '../../components/Navigation';
import { Footer } from '../../components/Footer';
import { MobileActionBar } from '../../components/MobileActionBar';
import { JsonLd } from '../../components/JsonLd';
import { NaverAnalytics } from '../../components/NaverAnalytics';
import { Analytics } from '../../components/Analytics';
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from '../../lib/organization';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  // Public review URLs can be measured without adding them to the search sitemap.
  const pages = await sitemap();
  const paths = Array.from(new Set([
    ...pages.map(({ url }) => new URL(url).pathname),
    '/news',
    ...['anseong', 'asan', 'suwon', 'osan'].map((city) => '/service-areas/' + city),
    ...FIELDS.map((field) => '/guides/' + field),
    ...getAllGuides().filter((guide) => !guide.draft && !canIndexGuide(guide))
      .map((guide) => '/guides/' + guide.field + '/' + guide.slug),
  ]));

  return (
    <>
      {/* 사이트 전역 구조화 데이터 — 여기서 1회만 삽입 (중복 금지, 지침 7단계) */}
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebSiteJsonLd()} />
      {/* GA4 — NEXT_PUBLIC_GA_ID 미설정 시 비활성 (지침 12단계) */}
      <Analytics paths={paths} />
      <NaverAnalytics />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-gold focus:text-white focus:rounded-sm focus:shadow-lg"
      >
        본문으로 건너뛰기
      </a>
      {/* pb-[…]: 모바일 하단 고정 액션 바(54px + safe-area)만큼 본문·푸터 여백 확보 */}
      <div className="min-h-screen bg-white flex flex-col pb-[calc(54px+env(safe-area-inset-bottom))] md:pb-0">
        <Navigation />
        <main id="main-content" role="main" className="flex-grow">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </div>
    </>
  );
}
