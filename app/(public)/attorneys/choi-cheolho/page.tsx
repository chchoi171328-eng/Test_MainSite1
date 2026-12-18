import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Phone, Scale, ExternalLink } from 'lucide-react';
import { JsonLd } from '../../../../components/JsonLd';
import { TrackedLink } from '../../../../components/TrackedLink';
import { CallLink } from '../../../../components/CallLink';
import CredentialGallery from '../../../../components/CredentialGallery';
import { buildAttorneyJsonLd, SITE_URL } from '../../../../lib/organization';
import { getAllCases } from '../../../../lib/cases';
import { getIndexableGuides, FIELD_LABELS } from '../../../../lib/content';

export const revalidate = 300;

export const metadata: Metadata = {
  title: '최철호 대표변호사 | 평택 사무실 · 주요 경력과 업무 분야',
  description:
    '법무법인 명 최철호 대표변호사의 대한변호사협회 형사법·민사법 전문분야 등록, GS건설·롯데건설 사내변호사 경력과 평택·안성 지역 법률상담 활동을 소개합니다.',
  alternates: {
    canonical: '/attorneys/choi-cheolho',
    languages: { ko: 'https://www.sllaw.co.kr/attorneys/choi-cheolho', en: 'https://www.lsfp.co.kr/attorneys/chulho-choi' },
  },
};

const EDUCATION = ['중앙대학교 컴퓨터공학과', '성균관대학교 법학전문대학원'];

const TRAINING = [
  '서울지방변호사회 건설부동산법연수원 제3기 연수과정 (2016)',
  '잉글랜드·웨일스 법정변호사협회 한국 변호사 교류 프로그램 (2015)',
  '대한상사중재원 국내 건설클레임 전문가과정 (2014)',
  '포덤대·성균관대 국제법 하계과정 (2010–2012)',
];

const APPOINTMENTS = [
  {
    office: '평택시국제교류재단 외국인 상담센터',
    roles: [{ title: '전문상담(법률분야) 자문위원', dates: '2024·2025년 위촉, 현 임기 2026. 5. 13. – 2029. 4. 12.' }],
    href: 'https://www.pief.or.kr/kor/page.do?PAGE=sub02_03',
    source: '상담센터 안내',
  },
  {
    office: '마을변호사',
    roles: [{ title: '제6·7·8기 위촉 · 제8기 안성시 공도읍·안성1동 담당', dates: '제8기 임기 2026. 8. 1. – 2028. 7. 31.' }],
    href: 'https://www.moj.go.kr/bbs/moj/117/613175/artclView.do',
    source: '법무부 배정 현황',
  },
  {
    office: '평택시',
    roles: [{ title: '정보공개심의회 위원', dates: '2025년 위촉' }],
  },
  {
    office: '평택경찰서',
    roles: [
      { title: '정보공개심의위원회 외부위원', dates: '2024년 5월, 2025년 8월' },
      { title: '전 수사민원상담센터 법률상담 변호사', dates: '2022. 3. – 2025. 3.' },
    ],
  },
  {
    office: '경기도안성교육지원청',
    roles: [
      { title: '전 학교폭력대책심의위원회 위원', dates: '2020. 3. – 2022. 2.' },
      { title: '전 교육공무원 일반징계위원회 위원' },
    ],
  },
];

const CAREER = [
  '(현) 법무법인 명 대표변호사',
  '(전) 법무법인 수호 변호사',
  '(전) GS건설 사내변호사',
  '(전) 롯데건설 사내변호사',
  '(전) 서울고등법원 실무수습',
  '(전) 서울북부지방법원 실무수습',
];

const PRACTICE_FOCUS = [
  { title: '형사 변호', href: '/practice/criminal' },
  { title: '민사 소송', href: '/practice/civil' },
  { title: '이혼', href: '/practice/divorce' },
  { title: '상속', href: '/practice/inheritance' },
  { title: '부동산', href: '/practice/real-estate' },
  { title: '건설·공사대금', href: '/practice/construction' },
  { title: '플랜트·EPC', href: '/practice/construction/plant' },
  { title: '기업 법무', href: '/practice/corporate' },
];

const PRINCIPLES = [
  '승산 없는 소송은 권하지 않습니다. 선임 전에 실익부터 판단합니다.',
  '한 사건을 끝까지 책임지기 위해, 동시에 진행하는 사건 수를 의도적으로 제한합니다.',
  '상담부터 변론까지 같은 변호사가 담당합니다.',
  '듣기 좋은 말보다 뼈아픈 조언이 필요할 때 주저하지 않습니다.',
];

export default async function AttorneyProfilePage() {
  const relatedCases = getAllCases().slice(0, 3);
  const relatedGuides = getIndexableGuides()
    .slice(0, 3);

  const profilePageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/attorneys/choi-cheolho#profilepage`,
    mainEntity: { '@id': `${SITE_URL}/attorneys/choi-cheolho#person` },
    about: { '@id': `${SITE_URL}/attorneys/choi-cheolho#person` },
  };

  return (
    <div className="pt-20">
      <JsonLd data={buildAttorneyJsonLd()} />
      <JsonLd data={profilePageJsonLd} />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          {/* Profile Header */}
          <div className="grid md:grid-cols-12 gap-12 items-start mb-14">
            <div className="md:col-span-4">
              <div className="relative">
                <Image
                  src="/images/attorney-profile.jpg"
                  alt="법무법인 명 최철호 대표변호사 프로필 사진"
                  width={1200}
                  height={1800}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="w-full h-auto object-cover shadow-lg"
                />
                <div className="absolute bottom-0 left-0 bg-brand-dark text-white p-4 w-full">
                  <p className="font-serif font-bold text-xl">최철호</p>
                  <p className="text-xs text-brand-gold uppercase tracking-wider">Chulho Choi · Representative Attorney</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-2 break-keep">최철호 대표변호사</h1>
              <p className="text-gray-500 mb-2">법무법인 명(SOL &amp; LUNA) · 평택</p>
              <p className="text-sm text-gray-700 mb-8 break-keep">대한변호사협회 형사법·민사법 전문분야 등록 (2018)</p>

              <div className="space-y-4 text-gray-600 leading-relaxed break-keep mb-10">
                <p>
                  GS건설·롯데건설 사내변호사로 일했습니다. 기업이 법을 어떻게 활용하는지 안에서 보고 왔습니다.
                </p>
                <p>
                  컴퓨터공학과 법학을 함께 공부했습니다. 복잡한 사건 구조를 분해해서 보는 훈련이 되어 있습니다.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <h2 className="font-bold text-brand-dark mb-3 border-b border-gray-200 pb-2">학력</h2>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {EDUCATION.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <h2 className="font-bold text-brand-dark mt-6 mb-3 border-b border-gray-200 pb-2">주요 연수</h2>
                  <ul className="space-y-2 text-sm text-gray-600 break-keep">
                    {TRAINING.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div>
                  <h2 className="font-bold text-brand-dark mb-3 border-b border-gray-200 pb-2">경력</h2>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {CAREER.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <section id="community" className="mb-12 scroll-mt-28 break-keep" aria-labelledby="community-heading">
            <h2 id="community-heading" className="text-2xl font-serif font-bold text-brand-dark mb-6">평택·안성 지역 활동</h2>
            <dl className="divide-y divide-gray-200 border-y border-gray-200">
              {APPOINTMENTS.map(item => (
                <div key={item.office} className="grid gap-2 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] md:gap-8">
                  <dt className="font-medium text-brand-dark">{item.office}</dt>
                  <dd className="space-y-3 text-sm text-gray-700 leading-relaxed">
                    {item.roles.map(role => (
                      <div key={role.title} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span>{role.title}</span>
                        {role.dates && <span className="text-[13px] text-gray-600">{role.dates}</span>}
                      </div>
                    ))}
                    {item.href && <a href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[13px] text-gray-600 underline decoration-gray-300 underline-offset-4 hover:text-brand-dark">{item.source}<ExternalLink size={12} aria-hidden="true" /></a>}
                  </dd>
                </div>
              ))}
            </dl>
            <CredentialGallery />
          </section>

          <section className="mb-20 break-keep" aria-labelledby="other-service-heading">
            <h2 id="other-service-heading" className="mb-4 text-lg font-bold text-brand-dark">그 밖의 공익·위원회 활동</h2>
            <ul className="space-y-2 text-sm leading-relaxed text-gray-700">
              <li>수원대학교 교원징계위원회 위원 (2022년 선임)</li>
              <li>사단법인 소비자와함께 지역변호사위원회 경기지부 운영위원 (2017. 12. – 2019. 12.)</li>
              <li>서울시 공익변호사단 마을변호사 (2016년 금천구 시흥3동 배정)</li>
              <li>한국지적재산권변호사협회 국제위원회 위원 (2015·2016년)</li>
            </ul>
          </section>

          {/* Practice Focus */}
          <div className="mb-20">
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-6">주요 취급 분야</h2>
            <div className="flex flex-wrap gap-3">
              {PRACTICE_FOCUS.map((area) => (
                <Link
                  key={area.title}
                  href={area.href}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-sm text-brand-dark hover:border-brand-gold hover:text-brand-gold transition-colors"
                >
                  <Scale size={16} className="text-brand-gold" />
                  {area.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Principles */}
          <div className="mb-20 bg-brand-light p-8 md:p-12 rounded-sm">
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-6">사건 수행 원칙</h2>
            <ul className="space-y-4">
              {PRINCIPLES.map((principle) => (
                <li key={principle} className="flex items-start gap-3 text-gray-600 leading-relaxed break-keep">
                  <span className="w-1.5 h-1.5 bg-brand-gold rounded-full mt-2.5 shrink-0"></span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Success Cases */}
          {relatedCases.length > 0 && (
            <div className="mb-20">
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-2xl font-serif font-bold text-brand-dark">관련 성공사례</h2>
                <Link href="/cases" className="text-sm text-gray-500 hover:text-brand-gold transition-colors">
                  전체 보기 &rarr;
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedCases.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/cases/${item.slug}`}
                    className="block border border-gray-100 p-6 rounded-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold text-brand-gold uppercase tracking-wider border border-brand-gold/30 px-2 py-1">{item.fieldLabel}</span>
                      <span className="text-xs font-bold text-brand-dark">{item.result}</span>
                    </div>
                    <p className="font-bold text-brand-dark group-hover:text-brand-gold transition-colors line-clamp-2 break-keep">{item.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 관련 법률정보 — 가이드에서 자동 생성 (가이드 0건이면 섹션 숨김) */}
          {relatedGuides.length > 0 && (
            <div className="mb-20">
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-2xl font-serif font-bold text-brand-dark">관련 법률정보</h2>
                <Link href="/legal-info" className="text-sm text-gray-500 hover:text-brand-gold transition-colors">
                  전체 보기 &rarr;
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.field}/${guide.slug}`}
                    className="block border border-gray-100 p-6 rounded-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="text-xs text-gray-400 mb-2">{FIELD_LABELS[guide.field]}</div>
                    <p className="font-bold text-brand-dark group-hover:text-brand-gold transition-colors line-clamp-2 break-keep">
                      {guide.listingTitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Consultation & English Site */}
          <div className="border-t border-gray-100 pt-12">
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-4">상담 안내</h2>
            {/* 표준 상담료 블록 — 정본 (FIELD_MASTER_PLAN 상담료 개편) */}
            <div className="mb-6 border border-gray-200 bg-gray-50 p-5 rounded-sm text-gray-600 space-y-1 break-keep">
              <p className="font-bold text-brand-dark">대표변호사 법률상담</p>
              <p className="text-brand-dark font-medium">60분 기준 · 150,000원 (VAT 포함)</p>
              <p>상담이 30분 이내에 끝나면 100,000원만 받습니다.</p>
              <p>사실관계와 자료를 확인하고, 법적 쟁점과 대응 방향을 말씀드립니다.</p>
              <p className="text-sm text-gray-500 pt-1">예약제로 운영되며, 한국어·영어 상담 동일 요금입니다.</p>
            </div>
            <p className="text-gray-600 mb-8 break-keep">
              상담 후 의뢰하지 않으셔도 됩니다.<br />
              먼저 상황을 정확히 아는 것이 시작입니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/consultation"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-gold text-white font-bold rounded-sm hover:bg-yellow-700 shadow-lg transition-all"
              >
                온라인 상담 신청 <ArrowRight size={18} />
              </Link>
              <CallLink
                location="attorney_profile"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-brand-dark text-brand-dark font-bold rounded-sm hover:bg-brand-dark hover:text-white transition-all"
              >
                <Phone size={18} /> 031-658-6100
              </CallLink>
              <TrackedLink
                href="https://www.lsfp.co.kr/"
                target="_blank"
                rel="noopener noreferrer"
                event="english_site_click"
                eventParams={{ location: 'attorney_profile' }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-gray-300 text-gray-600 font-bold rounded-sm hover:border-brand-gold hover:text-brand-gold transition-all"
              >
                English Profile <ExternalLink size={16} />
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
