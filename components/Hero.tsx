import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { homeHeading } from '../app/(public)/fonts/home';
import { ConsultationInfo } from './ConsultationInfo';

export const Hero: React.FC = () => {
  return (
    <section className="relative flex min-h-screen supports-[height:100svh]:min-h-[100svh] items-center justify-center overflow-hidden pt-24 pb-[calc(86px+env(safe-area-inset-bottom))] md:pt-28 md:pb-[72px]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/brand/hero-court-view.webp"
          alt="법무법인 명 사무실에서 바라본 수원지방법원 평택지원과 수원지방공소청 평택지청"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 hero-overlay after:absolute after:inset-0 after:bg-[#06101e]/[.17]" />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center px-5 text-center text-white break-keep">
        <p className="mb-5 flex items-center gap-3 text-[13px] font-medium tracking-wide text-[#f6ddbd] md:text-[15px]">
          평택
          <span aria-hidden="true" className="h-3 w-px bg-current opacity-65" />
          대표변호사 직접 상담
        </p>
        <h1
          className={`${homeHeading.className} text-[clamp(32px,9.7vw,38px)] md:text-[clamp(42px,5.5vw,68px)] font-bold leading-[1.3] tracking-[-.03em]`}
          style={{ textShadow: '0 2px 22px rgba(10,14,22,.45)' }}
        >
          모든 사건을 <br className="md:hidden" />
          맡지는 않습니다.
        </h1>
        <p
          className="mt-[18px] mb-[34px] text-[15px] md:text-xl leading-relaxed text-gray-100"
          style={{ textShadow: '0 1px 12px rgba(10,14,22,.65)' }}
        >
          승산 없는 소송은 권하지 않습니다.
        </p>
        <a
          href="#situations"
          className="group flex w-[88%] max-w-[296px] items-center justify-center gap-5 rounded-sm bg-[#d2b18b] px-6 py-3.5 font-semibold text-[#182331] shadow-lg transition-colors hover:bg-[#dfc19f] md:w-auto md:px-8"
        >
          어떤 상황이신가요?
          <ArrowRight size={18} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </a>
        <ConsultationInfo />
      </div>

      {/* 사진 설명 캡션 — 좌→우 배치 순서(왼쪽 지청 / 오른쪽 지원)와 일치 */}
      <p className="absolute bottom-4 right-5 hidden text-[11.5px] font-light tracking-[.02em] text-white/70 md:block">
        사무실에서 바라본 수원지방공소청 평택지청 · 수원지방법원 평택지원
      </p>
    </section>
  );
};
