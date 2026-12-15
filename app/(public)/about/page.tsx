import type { Metadata } from 'next';
import { PageHeader } from '../../../components/PageHeader';
import { About } from '../../../components/About';

export const metadata: Metadata = {
  title: { absolute: '평택 법무법인 명 소개와 수임 원칙' },
  description:
    '평택 법무법인 명의 사건 검토와 수임 원칙, 최철호 대표변호사의 경력과 주요 업무 분야를 소개합니다.',
  alternates: {
    canonical: '/about',
    languages: { ko: 'https://www.sllaw.co.kr/about', en: 'https://www.lsfp.co.kr/about' },
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About Us"
        title="법인 소개"
        subtitle="먼저 듣고, 솔직하게 말씀드립니다."
        imageSrc="/assets/brand/office-light.webp"
        imageAlt="창가에 빛이 드는 변호사 사무실 책상"
      />
      <About />
    </>
  );
}
