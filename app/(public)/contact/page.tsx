import type { Metadata } from 'next';
import { PageHeader } from '../../../components/PageHeader';
import { Contact } from '../../../components/Contact';

export const metadata: Metadata = {
  title: { absolute: '법무법인 명 연락처와 오시는 길' },
  description:
    '평택시 평남로 1029-1 SJ프라자 5층. 전화 031-658-6100, 이메일 sllaw@sllaw.co.kr. 사무실 위치와 운영시간을 확인하세요.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader label="Location" title="오시는 길" />
      <Contact />
    </>
  );
}
