import type { Metadata } from 'next';
import { Fees } from '../../../components/Fees';

export const metadata: Metadata = {
  title: '상담료와 수임료',
  description:
    '법무법인 명의 수임료 안내. 사건 영역별 착수금 범위와 상담료를 처음부터 안내합니다. 대표변호사 법률상담은 60분 기준 150,000원(VAT 포함), 30분 이내에 끝나면 100,000원만 받습니다.',
  alternates: { canonical: '/fees' },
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
