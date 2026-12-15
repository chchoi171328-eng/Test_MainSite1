import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SuccessDetail } from '../../../../components/SuccessDetail';
import { getAllCases, getCase } from '../../../../lib/cases';
import { JsonLd } from '../../../../components/JsonLd';
import { SITE_URL } from '../../../../lib/organization';
import { buildBreadcrumbJsonLd } from '../../../../lib/seo';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllCases().map((c) => ({ slug: c.slug }));
}

// Disambiguate older cases with identical labels using their published facts.
const topics: Record<string, string> = {
  'dui-fine': '음주운전 재심',
  'dui-fine-2': '약식명령 후 다시 기소된 음주운전',
  'unlicensed-dui-suspended-sentence': '무면허·음주운전 재범 (2018년 판결)',
  'unlicensed-dui-suspended-sentence-2': '무면허·음주운전 재범 (2017년 판결)',
  'occupational-breach-no-charge': '영업비밀 누설 및 업무상배임',
  'indecent-assault-no-charge-2': '아동·청소년성보호법상 강제추행 사례 1',
  'indecent-assault-no-charge-3': '아동·청소년성보호법상 강제추행 사례 2',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const caseItem = getCase(params.slug);
  if (!caseItem) return { title: '성공사례' };
  const topic = topics[params.slug] || caseItem.listTitle;
  const outcome = caseItem.result && !topic.endsWith(caseItem.result) ? ' · ' + caseItem.result : '';
  return {
    title: topic + outcome + ' | 수행사례',
    description: caseItem.summary || [topic + outcome, '법무법인 명의 ' + caseItem.fieldLabel + ' 사건 수행 기록입니다. 개별 사건의 결과는 구체적인 사실관계에 따라 달라집니다.'].join('. '),
    alternates: { canonical: `/cases/${params.slug}` },
  };
}

export default function CaseDetailPage({ params }: Props) {
  const caseItem = getCase(params.slug);
  if (!caseItem) notFound();

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: caseItem.title,
    description: `${caseItem.fieldLabel} 사건 ${caseItem.result} — 법무법인 명의 성공사례`,
    url: `${SITE_URL}/cases/${params.slug}`,
    ...(caseItem.date ? { datePublished: caseItem.date } : {}),
    author: { '@id': `${SITE_URL}/attorneys/choi-cheolho#person` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/cases/${params.slug}`,
    inLanguage: 'ko',
  };

  return (
    <div className="pt-20">
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '홈', path: '/' },
          { name: '성공사례', path: '/cases' },
          { name: caseItem.title, path: `/cases/${params.slug}` },
        ])}
      />
      <SuccessDetail caseItem={caseItem} />
    </div>
  );
}
