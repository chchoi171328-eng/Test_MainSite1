import React from 'react';
import Link from 'next/link';
import { Gavel, Building2, Users, HardHat, Home, Shield } from 'lucide-react';
import { PracticeArea } from '../types';

/**
 * 업무 분야 카드 6종 — 순서 고정 (마스터 플랜 1-1)
 * 형사 → 민사 → 가사 → 부동산 → 건설·공사대금 → 기업
 * - 카드·세부 키워드 링크는 세부 페이지 8종과 동시 배포 (지침 1-1 일괄 적용)
 * - 질문형 카피는 /practice에서만 표시 (라우팅 지침 작업 2 — 홈 상황 섹션과 중복 방지)
 */
interface AreaWithKeywords extends PracticeArea {
  href: string;
  question: string;
  keywords?: { label: string; slug?: string; href?: string }[];
}

const PRIMARY_AREAS: AreaWithKeywords[] = [
  {
    id: '1',
    title: '형사 변호',
    description: '경찰 조사 준비와 형사재판 변호, 피해자의 고소대리를 맡습니다.',
    icon: Shield,
    href: '/practice/criminal',
    question: '경찰 조사를 앞두고 계시거나, 고소를 생각하고 계신가요?',
    keywords: [
      { label: '경찰 조사', slug: 'criminal' },
      { label: '형사재판', slug: 'criminal' },
      { label: '피해자·고소', href: '/practice/criminal-victim' },
    ],
  },
  {
    id: '2',
    title: '민사 소송',
    description: '대여금·물품대금 회수와 계약 분쟁, 청구를 받은 쪽의 대응을 함께 다룹니다.',
    icon: Gavel,
    href: '/practice/civil',
    question: '받을 돈이 있거나, 법원에서 소장을 받으셨나요?',
    keywords: [
      { label: '대여금·채권 회수', slug: 'civil' },
      { label: '손해배상', slug: 'civil' },
      { label: '계약 분쟁', slug: 'civil' },
    ],
  },
  {
    id: '3',
    title: '가사(이혼·상속)',
    description: '이혼에 따른 재산분할과 자녀 문제, 가족 간 상속 분쟁을 다룹니다.',
    icon: Users,
    href: '/practice/divorce',
    question: '이혼을 생각 중이시거나, 상속 문제가 생기셨나요?',
    keywords: [
      { label: '이혼·재산분할', slug: 'divorce' },
      { label: '양육권', slug: 'divorce' },
      // 상속 분쟁 세부 키워드 직링크 — 동시 배포 필수 항목 (마스터 플랜 1-3)
      { label: '상속 분쟁', href: '/practice/inheritance' },
    ],
  },
];

const SECONDARY_AREAS: AreaWithKeywords[] = [
  {
    id: '4',
    title: '부동산',
    description: '주택·상가 명도, 공유물분할과 매매계약 해제, 토지 소유권 분쟁을 다룹니다.',
    icon: Home,
    href: '/practice/real-estate',
    question: '건물을 돌려받거나 공동 소유 부동산을 정리해야 하나요?',
    keywords: [
      { label: '명도소송', href: '/practice/real-estate#eviction' },
      { label: '공유물분할', slug: 'real-estate' },
      { label: '매매계약 분쟁', slug: 'real-estate' },
    ],
  },
  {
    id: '5',
    title: '건설·공사대금',
    description: 'GS건설·롯데건설 사내변호사 경험을 바탕으로 추가공사비, 하자, 지체상금과 정산 내역을 검토합니다.',
    icon: HardHat,
    href: '/practice/construction',
    question: '공사대금을 받지 못했거나 과도한 청구를 받으셨나요?',
    keywords: [
      { label: '공사대금·하도급대금', slug: 'construction' },
      { label: '소멸시효', href: '/guides/construction/statute-of-limitations' },
      // 플랜트 특화 페이지 직링크 (PLANT_PAGE_BRIEF 작업 3 — 태그 형태 부제)
      { label: '플랜트 분쟁', href: '/practice/construction/plant' },
    ],
  },
  {
    id: '6',
    title: '기업 법무',
    description: '계약 검토부터 거래처와의 분쟁, 노동청·노동위원회 사건의 회사 측 대응까지 맡습니다.',
    icon: Building2,
    href: '/practice/corporate',
    question: '거래 조건을 검토하거나 회사의 대응을 정해야 하나요?',
    keywords: [
      { label: '계약서 검토·자문', slug: 'corporate' },
      { label: '기업 분쟁 대응', slug: 'corporate' },
      { label: '인사·노동', slug: 'corporate' },
    ],
  },
];

/** 세부 키워드 목록 — href가 있는 항목만 링크 (상속 분쟁 직링크 등) */
function KeywordList({ keywords, className = '' }: { keywords: { label: string; slug?: string; href?: string }[]; className?: string }) {
  return (
    <p className={`text-xs text-gray-400 break-keep ${className}`}>
      {keywords.map((k, i) => (
        <React.Fragment key={k.label}>
          {i > 0 && <span aria-hidden="true"> / </span>}
          {k.href ? (
            // 카드 전체 링크(stretched-link) 위에서 독립 클릭 영역 유지 (UX 수정 2)
            <Link
              href={k.href}
              className="relative z-10 hover:text-brand-gold underline decoration-gray-300 underline-offset-2"
            >
              {k.label}
            </Link>
          ) : (
            <span data-slug={k.slug}>{k.label}</span>
          )}
        </React.Fragment>
      ))}
    </p>
  );
}

export const PracticeAreas: React.FC<{ showQuestions?: boolean }> = ({ showQuestions }) => {
  // 전 카드 동일 크기, 순서는 그물 우선 현행 유지 (UX 수정 1)
  const AREAS = [...PRIMARY_AREAS, ...SECONDARY_AREAS];

  return (
    <section id="practice" className="py-16 md:py-20 bg-brand-light">
      <div className="container mx-auto px-6 md:px-12">
        {/* 제목·서브 메시지는 PageHeader가 담당 */}

        <div className="grid md:grid-cols-3 gap-6">
          {AREAS.map((area) => (
            <div
              key={area.id}
              className="relative bg-white p-8 group hover:-translate-y-1 transition-transform duration-300 shadow-sm hover:shadow-xl border border-transparent hover:border-brand-gold/20"
            >
              <div className="w-14 h-14 bg-brand-light rounded-full flex items-center justify-center mb-5 group-hover:bg-brand-gold transition-colors duration-300">
                <area.icon className="text-brand-dark group-hover:text-white transition-colors duration-300" size={28} />
              </div>
              <h2 className="text-xl lg:text-2xl font-serif font-bold text-brand-dark mb-3 group-hover:text-brand-gold transition-colors break-keep">
                {/* stretched-link — 카드 전체 클릭 영역 (UX 수정 2) */}
                <Link href={area.href} className="after:absolute after:inset-0 after:content-['']">
                  {area.title}
                </Link>
              </h2>
              {showQuestions && (
                <p className="text-sm font-medium text-[#8a6f4d] mb-3 break-keep">{area.question}</p>
              )}
              <p className="text-sm text-gray-500 leading-relaxed break-keep">
                {area.description}
              </p>
              {area.keywords && <KeywordList keywords={area.keywords} className="mt-4 pt-4 border-t border-gray-100" />}
            </div>
          ))}
        </div>

        {/* 기타 카드 대체 문장 (마스터 플랜 1-1 변경 2) */}
        <p className="mt-8 text-sm text-gray-500 break-keep">
          위 분야에 속하지 않는 사건은 상담에서 내용을 듣고 진행 가능 여부를 먼저 말씀드립니다.
        </p>
      </div>
    </section>
  );
};
