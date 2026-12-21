import React from 'react';
import { PSection, ResourceList } from './PracticeShared';
import { getIndexableGuides, getGuidesForPractice, FieldKey } from '../../lib/content';
import { getToolsForField } from '../../data/smart-tools';

/**
 * 세부 페이지 §9 「직접 확인해보실 수 있는 것들」 — 빌드 시 자동 생성 (지침 작업 5)
 * - 분야 가이드 최대 2건과 관련 도구 중 이미 본문에서 안내한 항목은 제외한다.
 * - 가이드 0건이면 도구만 노출한다 (깨진 링크 금지). 더미(_sample-guide)는 제외된다.
 * - preferTag: 특화 페이지용 — 해당 태그(tags)의 가이드를 먼저 채우고, 없으면 분야 일반
 *   가이드로 채운다 (플랜트 지침 작업 3: tags:["plant"] 우선 노출).
 */
export function PracticeResources({
  field, preferTag, situations, otherLinks = [],
}: {
  field: FieldKey;
  preferTag?: string;
  situations: { href?: string }[];
  otherLinks?: string[];
}) {
  const linked = new Set([...situations.map((item) => item.href), ...otherLinks]);
  let guides = getGuidesForPractice(field, 4);

  if (preferTag) {
    // tags 조회가 0건이거나 필드가 비어 있어도 예외 없이 분야 일반 가이드로 폴백한다
    // (PLANT_PAGE_BRIEF 작업 3 — 빈 배열 처리 필수)
    const tagged = getIndexableGuides().filter(
      (g) => g.field === field && (g.tags ?? []).includes(preferTag),
    );
    if (tagged.length > 0) {
      guides = [...tagged, ...guides.filter((g) => !tagged.some((t) => t.slug === g.slug))].slice(0, 4);
    }
  }

  const tools = getToolsForField(field, guides.length > 0 ? 4 - Math.min(guides.length, 2) : 4);

  const items = [
    ...guides.slice(0, 2).map((g) => ({
      label: g.listingTitle,
      tag: '법률정보',
      href: `/guides/${g.field}/${g.slug}`,
    })),
    ...tools.map((t) => ({ label: t.label, tag: '스마트 도구', href: t.href })),
  ].filter((item) => !linked.has(item.href));

  if (items.length === 0) return null;

  return (
    <PSection title="직접 확인해보실 수 있는 것들" lead="상담 전에 활용해 보세요.">
      <ResourceList items={items} />
    </PSection>
  );
}
