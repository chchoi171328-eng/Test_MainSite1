import type { Metadata } from 'next';
import { PageHeader } from '../../../components/PageHeader';
import { Consultation } from '../../../components/Consultation';

export const metadata: Metadata = {
  title: '평택 변호사 상담 신청 | 방문·전화 상담 예약',
  description:
    '법무법인 명에 연락처와 사건 개요를 남겨 상담을 신청하세요. 대표변호사 상담료는 60분 기준 15만 원, 30분 이내에 끝나면 10만 원입니다(부가세 포함).',
  alternates: {
    canonical: '/consultation',
    languages: { ko: 'https://www.sllaw.co.kr/consultation', en: 'https://www.lsfp.co.kr/contact' },
  },
};

export default function ConsultationPage() {
  return (
    <>
      {/* consult-chairs 이미지는 헤더 배경으로만 사용 (본문 중복 제거, 지침) */}
      <PageHeader
        label="Consultation"
        title="온라인 상담 신청"
        subtitle="사소한 질문이라도 괜찮습니다."
        imageSrc="/assets/brand/consult-chairs.webp"
        imageAlt="법무법인 명 상담실의 좌석"
      />
      <Consultation />
    </>
  );
}
