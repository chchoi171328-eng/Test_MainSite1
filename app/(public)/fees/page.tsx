import type { Metadata } from 'next';
import { Fees } from '../../../components/Fees';

export const metadata: Metadata = {
  title: '평택 변호사 상담료·수임료 | 사건별 착수금 안내',
  description:
    '대표변호사 상담료는 60분 기준 15만 원이며 30분 이내에 끝나면 10만 원입니다(부가세 포함). 사건별 착수금 범위와 정액 수임료, 기업 자문료를 확인하세요.',
  alternates: {
    canonical: '/fees',
    languages: { ko: 'https://www.sllaw.co.kr/fees', en: 'https://www.lsfp.co.kr/fees' },
  },
};

export default function FeesPage() {
  return (
    <>
      <header className="border-b border-brand-gold bg-brand-dark pt-16 md:pt-[72px]">
        <div className="mx-auto flex max-w-[940px] flex-row-reverse items-center justify-between gap-1 px-4 py-[18px] min-[360px]:px-[22px] md:flex-col md:items-start md:px-10 md:py-6">
          <p className="font-serif text-[11px] uppercase tracking-[0.18em] text-[#d4b490]">Legal Fees</p>
          <h1 className="font-serif text-[25px] font-bold leading-snug tracking-tight text-white md:text-3xl">
            상담료와 수임료
          </h1>
        </div>
      </header>
      <Fees />
    </>
  );
}
