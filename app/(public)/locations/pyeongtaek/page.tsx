import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Clock, ChevronRight, ArrowRight, MessageSquare } from 'lucide-react';
import { JsonLd } from '../../../../components/JsonLd';
import { CallLink } from '../../../../components/CallLink';
import { ORG, SITE_URL } from '../../../../lib/organization';
import { FIELDS, FIELD_LABELS } from '../../../../lib/content';

export const metadata: Metadata = {
  title: { absolute: '평택 변호사 사무실 | 법무법인 명 상담료·예약·오시는 길' },
  description:
    '평택시 평남로 1029-1 SJ프라자 5층에서 최철호 대표변호사와 상담하실 수 있습니다. 방문 예약 031-658-6100. 상담료와 사건별 수임료, 지도와 주차 안내를 확인하세요.',
  alternates: {
    canonical: '/locations/pyeongtaek',
    languages: { ko: 'https://www.sllaw.co.kr/locations/pyeongtaek', en: 'https://www.lsfp.co.kr/location' },
  },
};

const SERVICE_AREAS = [
  { slug: 'suwon', name: '수원' },
  { slug: 'anseong', name: '안성' },
  { slug: 'osan', name: '오산' },
  { slug: 'asan', name: '아산' },
];

export default function PyeongtaekPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '홈', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: '평택 사무실', item: `${SITE_URL}/locations/pyeongtaek` },
    ],
  };

  return (
    <div className="pt-20">
      <JsonLd data={breadcrumbJsonLd} />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          {/* Breadcrumb */}
          <nav aria-label="현재 위치" className="flex items-center gap-1 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-brand-gold transition-colors">홈</Link>
            <ChevronRight size={14} />
            <span className="text-brand-dark font-medium">평택 사무실</span>
          </nav>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-4 break-keep">
            법무법인 명 평택 사무실
          </h1>
          <p className="text-gray-600 leading-relaxed break-keep mb-4 max-w-2xl">
            최철호 대표변호사와의 방문 상담은 예약제로 운영합니다. 평택 사무실에 방문하기 어려우시면 전화 상담을 신청하실 수 있습니다.
          </p>
          <nav aria-label="방문 전 확인" className="flex flex-wrap gap-x-6 gap-y-3 mb-10 text-sm font-bold text-brand-dark underline underline-offset-4">
            <Link href="/fees">상담료와 사건별 수임료</Link>
            <Link href="/consultation" data-booking-position="pyeongtaek_info">상담 신청</Link>
            <a href="https://www.google.com/maps/search/?api=1&amp;query=경기도+평택시+평남로+1029-1" target="_blank" rel="noopener noreferrer">
              구글 지도에서 보기
            </a>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-full text-brand-gold shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h2 className="font-bold text-brand-dark mb-1">주소</h2>
                  <p className="text-gray-600">{ORG.address.full}</p>
                  {/* TODO: 주차 안내 — 실제 주차 가능 여부·방법 확인 후 구체 내용 기재 */}
                  <p className="text-sm text-gray-500 mt-2">주차는 방문 전 전화 주시면 안내해 드립니다.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-full text-brand-gold shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h2 className="font-bold text-brand-dark mb-1">전화</h2>
                  <CallLink location="pyeongtaek_info" className="text-gray-600 hover:text-brand-gold transition-colors">
                    {ORG.telephone}
                  </CallLink>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-full text-brand-gold shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <h2 className="font-bold text-brand-dark mb-1">운영시간</h2>
                  <p className="text-gray-600">평일 09:00 - 18:00</p>
                  <p className="text-gray-600">주말/공휴일: 예약제 운영</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-light p-3 rounded-full text-brand-gold shrink-0">
                  <MessageSquare size={22} />
                </div>
                <div>
                  <h2 className="font-bold text-brand-dark mb-1">상담 방식</h2>
                  <p className="text-gray-600 break-keep">
                    방문 상담은 사전 예약제로 진행합니다. 대표변호사 법률상담은 60분 기준 150,000원(VAT 포함)이며, 상담이 30분 이내에 끝나면 100,000원만 받습니다. 사실관계와 자료를 확인하고, 법적 쟁점과 대응 방향을 말씀드립니다.
                  </p>
                  <p className="mt-3 text-gray-600 break-keep">{ORG.phoneConsultationNotice}</p>
                  <p className="mt-3 text-gray-600 break-keep">
                    온라인으로 먼저 사건 개요를 남겨주시면 담당 변호사가 연락드립니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-80 lg:h-auto min-h-[320px] w-full bg-gray-200 rounded-sm overflow-hidden relative shadow-lg">
              <iframe
                loading="lazy"
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                src="https://maps.google.com/maps?q=경기도+평택시+평남로+1029-1&hl=ko&z=17&output=embed"
                className="absolute inset-0 w-full h-full"
                title="법무법인 명 평택 사무실 위치 지도"
              ></iframe>
            </div>
          </div>

          {/* 주요 업무 분야 */}
          <div className="mb-16">
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-6">주요 업무 분야</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {FIELDS.map((field) => (
                <Link
                  key={field}
                  href={`/practice/${field}`}
                  className="flex items-center justify-between px-5 py-4 bg-brand-light/50 rounded-sm border border-gray-100 hover:border-brand-gold/40 transition-all group"
                >
                  <span className="text-brand-dark font-medium group-hover:text-brand-gold transition-colors break-keep">
                    {FIELD_LABELS[field]}
                  </span>
                  <ChevronRight size={16} className="text-gray-300 group-hover:text-brand-gold transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* TODO: "평택에서 자주 문의되는 사건" 섹션 — 실제 수임 분포 데이터를 사용자가 제공하면 추가 (지침 14단계 워크플로우) */}

          {/* 대표변호사 */}
          <div className="mb-16 bg-brand-light p-8 md:p-10 rounded-sm flex flex-col md:flex-row md:items-center gap-6">
            <Image
              src="/images/attorney-profile.jpg"
              alt="최철호 대표변호사"
              width={96}
              height={96}
              // 2:3 세로 원본을 정사각형으로 자르므로 기본값(중앙)이면 얼굴 윗부분이 잘린다.
              // 얼굴이 원본 상단 약 26% 지점에 있어 크롭 창을 위로 올린다.
              className="w-24 h-24 object-cover object-[50%_20%] rounded-full shadow-md shrink-0"
            />
            <div>
              <h2 className="text-xl font-serif font-bold text-brand-dark mb-2">최철호 대표변호사</h2>
              <p className="text-gray-600 text-sm leading-relaxed break-keep mb-3">
                평택시국제교류재단 외국인 상담센터의 법률분야 자문위원으로 활동하고 있습니다.
                2022년 3월부터 2025년 3월까지 평택경찰서 수사민원상담센터에서 법률상담을 맡았습니다.
              </p>
              <Link href="/attorneys/choi-cheolho#community" className="text-brand-dark underline underline-offset-4 text-sm">
                경력과 지역 활동 보기 &rarr;
              </Link>
            </div>
          </div>

          {/* 인접 지역 */}
          <div className="mb-16">
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-4">인접 지역 상담 안내</h2>
            <p className="text-gray-600 break-keep mb-6">
              법무법인 명은 평택 사무실에서 수원·안성·오산·아산 지역의 부동산, 건설, 민사 및 형사 사건을 상담합니다.
            </p>
            <div className="flex flex-wrap gap-3">
              {SERVICE_AREAS.map((area) => (
                <Link
                  key={area.slug}
                  href={`/service-areas/${area.slug}`}
                  className="px-5 py-3 border border-gray-200 rounded-sm text-brand-dark hover:border-brand-gold hover:text-brand-gold transition-colors"
                >
                  {area.name} 지역 안내
                </Link>
              ))}
            </div>
          </div>

          {/* 상담 CTA */}
          <div className="border-t border-gray-100 pt-10">
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/consultation"
                data-booking-position="pyeongtaek_cta"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-gold text-white font-bold rounded-sm hover:bg-yellow-700 shadow-lg transition-all"
              >
                온라인 상담 신청 <ArrowRight size={18} />
              </Link>
              <CallLink
                location="pyeongtaek_cta"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-brand-dark text-brand-dark font-bold rounded-sm hover:bg-brand-dark hover:text-white transition-all"
              >
                <Phone size={18} /> {ORG.telephone}
              </CallLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
