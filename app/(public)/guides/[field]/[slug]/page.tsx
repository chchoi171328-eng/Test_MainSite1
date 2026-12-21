import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { buildBreadcrumbJsonLd } from '../../../../../lib/seo';
import { JsonLd } from '../../../../../components/JsonLd';
import { GuideBody } from '../../../../../components/guide/GuideBody';
import {
  LegalDisclaimer,
  GuideRelated,
  BrandCta,
  GuideMeta,
} from '../../../../../components/guide/GuideComponents';
import {
  getAllGuides,
  canIndexGuide,
  getGuide,
  getGuidesByField,
  extractToc,
  withHeadingIds,
  formatReviewedAt,
  FIELD_LABELS,
  isFieldKey,
} from '../../../../../lib/content';
import { SMART_TOOLS } from '../../../../../data/smart-tools';
import { SITE_URL } from '../../../../../lib/site';

export function generateStaticParams() {
  return getAllGuides().map((g) => ({ field: g.field, slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { field: string; slug: string };
}): Promise<Metadata> {
  const guide = getGuide(params.field, params.slug);
  if (!guide) return {};

  return {
    title: { absolute: `${guide.title} | 법무법인 명` },
    description: guide.metaDescription,
    keywords: guide.keywords,
    openGraph: {
      url: './',
      title: `${guide.title} | 법무법인 명`,
      description: guide.metaDescription,
      images: guide.thumbnail ? [guide.thumbnail] : undefined,
    },
    alternates: { canonical: `/guides/${guide.field}/${guide.slug}` },
    // 검색 공개하지 않은 글은 내부 링크를 통해 발견되더라도 색인을 차단한다.
    ...(canIndexGuide(guide) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default function GuidePage({ params }: { params: { field: string; slug: string } }) {
  if (!isFieldKey(params.field)) notFound();
  const guide = getGuide(params.field, params.slug);
  if (!guide) notFound();

  const toc = extractToc(guide.body);
  const body = withHeadingIds(guide.body);
  const reviewedLabel = formatReviewedAt(guide.reviewedAt);

  // 글 안에서 이미 안내한 자료는 하단 목록에서 다시 추천하지 않는다.
  const inlineLinks = new Set(
    Array.from(body.matchAll(/(?:\]\(|href=["'])(\/[^\s)"']+)/g), ([, href]) => href)
  );
  const relatedGuides = getGuidesByField(guide.field)
    .filter((g) => canIndexGuide(g) && guide.related.includes(g.slug) && g.slug !== guide.slug)
    .filter((g) => !inlineLinks.has(`/guides/${g.field}/${g.slug}`))
    .slice(0, 2);
  const plantPath = '/practice/construction/plant';
  const showPlant = guide.field === 'construction' && guide.tags.includes('plant') && !inlineLinks.has(plantPath);
  const relatedItems = [
    {
      label: showPlant ? '플랜트·EPC 계약 분쟁 안내' : `${FIELD_LABELS[guide.field]} — 업무 분야 안내`,
      tag: '업무 분야',
      href: showPlant ? plantPath : `/practice/${guide.field}`,
    },
    ...relatedGuides.map((g) => ({
      label: g.listingTitle,
      tag: `${FIELD_LABELS[guide.field]} 가이드`,
      href: `/guides/${g.field}/${g.slug}`,
    })),
    ...guide.tools
      .map((id) => SMART_TOOLS.find((t) => t.id === id))
      .filter((t): t is (typeof SMART_TOOLS)[number] => Boolean(t))
      .slice(0, 1)
      .map((t) => ({ label: t.label, tag: '스마트 도구', href: t.href })),
  ].filter((item) => !inlineLinks.has(item.href));

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([
        { name: '홈', path: '/' },
        { name: '법률정보', path: '/legal-info' },
        { name: FIELD_LABELS[guide.field], path: '/guides/' + guide.field },
        { name: guide.listingTitle, path: '/guides/' + guide.field + '/' + guide.slug },
      ])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.metaDescription,
          author: {
            '@type': 'Person',
            ...(guide.author === '최철호' ? { url: SITE_URL + '/attorneys/choi-cheolho' } : {}),
            name: `${guide.author} 변호사`,
          },
          publisher: {
            '@id': SITE_URL + '/#organization',
            '@type': 'Organization',
            name: '법무법인 명',
            url: SITE_URL,
          },
          inLanguage: 'ko',
          ...(guide.thumbnail ? { image: `${SITE_URL}${guide.thumbnail}` } : {}),
          mainEntityOfPage: `${SITE_URL}/guides/${guide.field}/${guide.slug}`,
        }}
      />

      {/* 헤더 — breadcrumb / H1 / 메타(분야 · 작성자 · 검토일) */}
      <div className="pt-28 pb-6 md:pt-32">
        <div className="max-w-[760px] mx-auto px-6">
          <div className="text-[12.5px] text-[#8a8578] mb-4">
            <Link href="/legal-info" className="text-[#8a8578] hover:text-brand-dark">
              법률정보
            </Link>
            <b className="text-[#c9c3b6] font-normal mx-1.5">›</b>
            <Link href={`/guides/${guide.field}`} className="text-[#8a8578] hover:text-brand-dark">
              {FIELD_LABELS[guide.field]}
            </Link>
            <b className="text-[#c9c3b6] font-normal mx-1.5">›</b>
            {guide.listingTitle}
          </div>
          <h1 className="font-serif text-[25px] md:text-[33px] font-bold leading-[1.45] break-keep text-[#1c1c1c]">
            {guide.title}
          </h1>
          <div className="mt-4 text-[12.5px] text-[#8a8578] flex gap-3 flex-wrap items-center">
            <span>{FIELD_LABELS[guide.field]}</span>
            <span className="w-[3px] h-[3px] bg-[#d5cfc2] rounded-full" aria-hidden="true" />
            <span>{guide.author} 변호사</span>
            {reviewedLabel && (
              <>
                <span className="w-[3px] h-[3px] bg-[#d5cfc2] rounded-full" aria-hidden="true" />
                <span>{reviewedLabel} 기준 확인</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-6">
        {guide.thumbnail && (
          <div className="mt-6 mb-1.5">
            <Image
              src={guide.thumbnail}
              alt={guide.listingTitle}
              width={1200}
              height={675}
              priority
              className="w-full h-auto rounded-sm"
            />
          </div>
        )}

        {/* 본문 — 요약 박스·도입·목차(<GuideToc />)는 MDX 안에서 표준 순서대로 배치된다 */}
        <article>
          <GuideBody source={body} toc={toc} />
        </article>

        <LegalDisclaimer />
        <GuideRelated items={relatedItems} />
        <BrandCta
          fieldLabel={FIELD_LABELS[guide.field]}
          focus={guide.consultationFocus}
          materials={guide.consultationMaterials}
        />
        <GuideMeta author={guide.author} reviewedAtLabel={reviewedLabel} />
      </div>
    </>
  );
}
