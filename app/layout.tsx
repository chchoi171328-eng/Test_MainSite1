import type { Metadata } from 'next';
import React from 'react';
import './globals.css';
import { WebFonts } from './WebFonts';
import { SITE_URL, ALLOW_INDEXING } from '../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '평택 변호사 상담 | 법무법인 명 · 최철호 대표변호사',
    template: '%s | 법무법인 명',
  },
  description:
    '평택 법무법인 명의 최철호 대표변호사가 부동산·건설·민사·형사·이혼 사건을 상담합니다. 상황에 맞는 대응 방법과 사건별 수임료, 상담 예약 방법을 확인하세요.',
  icons: { icon: '/images/logo.png' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '법무법인 명(SOL & LUNA)',
    // './'는 metadataBase 기준으로 현재 경로에 해석된다 — 페이지마다 og:url이 canonical과 같아진다
    url: './',
    images: ['/assets/brand/hero-court-view.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/brand/hero-court-view.webp'],
  },
  // 프리뷰 배포·명시적 차단 시에만 noindex (lib/site.ts ALLOW_INDEXING)
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
  // Bing은 공개 소유 확인 태그를 사용하고 Google과 네이버는 기존 환경변수를 유지한다.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    }),
    other: {
      'msvalidate.01': '3ADBF4CE548DD26E88E0AF764B525068',
      ...(process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION && {
        'naver-site-verification': process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION,
      }),
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <WebFonts />
      </head>
      <body>{children}</body>
    </html>
  );
}
