import type { Metadata } from 'next';
import { PageHeader } from '../../../components/PageHeader';
import { PracticeAreas } from '../../../components/PracticeAreas';

export const metadata: Metadata = {
  title: '평택 변호사 업무 분야 | 민사·형사·가사·기업 법무',
  description:
    '형사사건, 민사소송, 이혼과 상속, 부동산 분쟁, 건설·플랜트, 기업 법무 등 분야별로 상담이 필요한 상황과 대응 절차를 살펴보세요.',
  alternates: { canonical: '/practice' },
};

export default function PracticePage() {
  return (
    <>
      <PageHeader
        label="Practice Areas"
        title="업무 분야"
        subtitle="승산 없는 소송은 권하지 않습니다."
      />
      {/* 질문형 카피는 /practice에서만 표시 (홈 상황 섹션과 중복 방지 — 라우팅 지침 작업 2) */}
      <PracticeAreas showQuestions />
    </>
  );
}
