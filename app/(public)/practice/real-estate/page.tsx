import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PracticeHeader,
  PSection,
  PBody,
  SituationList,
  ProcedureTimeline,
  FaqAccordion,
  FeeBox,
  FeeText,
  MoreLink,
  PracticeCta,
} from '../../../../components/practice/PracticeShared';
import { PracticeCases } from '../../../../components/practice/PracticeCases';
import { PracticeResources } from '../../../../components/practice/PracticeResources';
import { getAllCases } from '../../../../lib/cases';

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: '평택 부동산 변호사 | 명도·공유물분할·매매 분쟁 | 법무법인 명' },
  description:
    '명도, 권리금, 공유물분할, 지상물매수청구, 취득시효, 지상권까지 — 부동산 소송은 법리를 사실관계에 맞추는 데서 승패가 갈립니다. 유형부터 확인하세요.',
  openGraph: {
      url: './',
    title: '평택 부동산 변호사 | 명도·공유물분할·매매 분쟁 | 법무법인 명',
    description:
      '명도, 권리금, 공유물분할, 지상물매수청구, 취득시효, 지상권까지 — 부동산 소송은 법리를 사실관계에 맞추는 데서 승패가 갈립니다. 유형부터 확인하세요.',
  },
  alternates: { canonical: '/practice/real-estate' },
};

export default async function RealEstatePage() {
  const cases = getAllCases();

  return (
    <>
      <PracticeHeader crumb="부동산" title="부동산" sub="계약서와 사실관계부터 차분히 봅니다." />

      {/* §2 도입 */}
      <PSection>
        <PBody>
          건물을 돌려받아야 하는 임대인과 보증금을 돌려받아야 하는 임차인, 이행을 요구하는 매수인과
          계약을 정리하려는 매도인, 공유 재산이 풀리지 않는 소유자 — 입장은 달라도 공통점이 있습니다.
          누구나 자기에게 권리가 있다고 생각하지만, 상대방도 그렇게 생각한다는 것입니다. 그래서 분쟁은
          주장의 문제가 아니라, 입증과 절차로 누구의 권리가 인정받느냐의 문제가 됩니다.
        </PBody>
        <PBody>
          부동산은 소송의 종류가 유난히 다양한 분야이기도 합니다. 명도, 권리금 손해배상, 공유물분할,
          지상물매수청구, 취득시효, 지상권, 토지인도, 분양권·매매계약 분쟁까지 — 유형마다 적용되는
          법리가 다르고, 같은 유형 안에서도 요건 하나하나가 다툼이 됩니다.
        </PBody>
        <PBody>
          그래서 부동산 소송에서 정말 중요한 것은, 복잡한 법리가 작용하는 지점을 사실관계에 정확히
          맞추는 일입니다. 계약서, 등기부, 점유의 경과 — 같은 사실도 어느 법리의 어느 요건 위에
          놓느냐에 따라 결과가 달라집니다. 여기에 상대방이 재산을 처분하거나 점유를 옮기기 전에
          묶어두는 보전조치까지, 순서와 설계가 결과를 만듭니다.
        </PBody>
      </PSection>

      {/* §3 이런 상황이라면 */}
      <PSection title="이런 상황이라면" lead="하나라도 해당된다면, 이 페이지가 도움이 됩니다.">
        <SituationList
          items={[
            { text: '임차인이 나가지 않아 상가·주택의 명도가 필요하다' },
            { text: '권리금 회수를 방해받았다' },
            { text: '공동 소유 부동산을 나누거나 정리하고 싶다' },
            { text: '토지 위의 건물·수목·시설물을 두고 다툼이 있다' },
            { text: '분양권·분양계약 관련 분쟁이 있다', grp: true },
            { text: '매매 계약 후 상대방이 이행하지 않거나 파기하려 한다' },
            { text: '계약이 끝났는데 보증금을 돌려받지 못하고 있다' },
          ]}
        />
      </PSection>

      {/* §4 타임라인 — 4단계 (협의 단계 없음, 실무 반영) */}
      <PSection
        title="부동산 분쟁은 이렇게 진행됩니다"
        lead="유형은 달라도 흐름은 같습니다. 묶어두고, 다투고, 집행합니다."
      >
        <ProcedureTimeline
          steps={[
            {
              title: '계약서와 사실관계 검토',
              desc: '계약서, 등기부, 주고받은 내용증명·문자까지 사실관계를 확인하는 단계입니다.',
              can: '할 수 있는 것 — 자료 정리, 사실관계에 적용될 법리의 검토, 청구의 근거와 상대방(등기부상 권리자)의 확인, 내용증명 발송(필요한 경우). 계약서의 한 줄이 사건 전체를 좌우하기도 합니다.',
            },
            {
              title: '보전조치',
              desc: '상대방이 재산을 처분하거나 점유를 옮기면 이긴 뒤에도 회복이 어려워집니다. 그 전에 묶어두는 단계입니다.',
              can: '할 수 있는 것 — 유형에 따라 임차권등기명령, 점유이전금지가처분, 처분금지가처분, 가압류 등(필요한 경우).',
            },
            {
              title: '소송',
              desc: '명도, 권리금 손해배상, 공유물분할, 토지인도, 소유권이전등기, 보증금 반환 등 유형에 맞는 청구로 다툽니다.',
              can: '할 수 있는 것 — 주장·증거 제출, 감정신청·사실조회 등 객관적 증거 확보, 조정 협의.',
            },
            {
              title: '판결과 집행',
              desc: '판결 후에도 상대방이 이행하지 않으면 집행해야 끝납니다. 명도집행, 경매와 배당 등이 이 단계입니다.',
              can: '할 수 있는 것 — 유형에 따른 강제집행 절차.',
            },
          ]}
          close="부동산 소송은 사실관계를 맞는 법리 위에 얹는 데서 승패가 갈리고, 보전조치가 그 결과를 지킵니다."
        />
      </PSection>

      {/* §5 분쟁 유형 9종 (#types 앵커 섹션) */}
      <PSection
        id="types"
        tinted
        title="명도부터 공유물분할까지"
        lead="지속적으로 다루고 있는 부동산 분쟁의 유형입니다."
      >
        <PBody>
          아래는 임대인과 임차인, 매도인과 매수인, 토지와 건물 어느 쪽이든 다뤄 온 유형들입니다. 지금
          사건이 어디에 해당하는지부터 확인해 보세요.
        </PBody>
        <div id="eviction" className="scroll-mt-24">
          <PBody className="mb-2">
            <strong className="font-semibold">상가·주택 명도.</strong> 나가지 않는 임차인은 절차로
            내보내야 오히려 빠릅니다. 점유이전금지가처분을 먼저 하고, 명도소송과 집행으로 마무리합니다.
          </PBody>
          <nav aria-label="명도소송 유형별 안내" className="flex flex-wrap gap-3 mb-5">
            <Link href="/guides/real-estate/housing-eviction" className="inline-flex items-center min-h-[44px] border border-gray-300 bg-white px-4 text-sm font-medium text-brand-dark hover:border-brand-gold">
              주택 명도소송 안내
            </Link>
            <Link href="/guides/real-estate/commercial-eviction" className="inline-flex items-center min-h-[44px] border border-gray-300 bg-white px-4 text-sm font-medium text-brand-dark hover:border-brand-gold">
              상가 명도소송 안내
            </Link>
          </nav>
        </div>
        <PBody>
          <strong className="font-semibold">임대차보증금.</strong> 반환 청구 소송을 다룹니다. 이사가
          급한 경우 필요한 임차권등기명령은 정형화된 절차라 직접 신청하시는 경우도 많으며, 필요한
          범위를 상담에서 구분해 드립니다.
        </PBody>
        <PBody>
          <strong className="font-semibold">권리금 손해배상.</strong> 임대인이 권리금 회수를 정당한
          사유 없이 방해한 경우의 배상 청구입니다. 신규 임차인을 주선했는지 등 요건의 충족 여부가
          승패를 가르기 때문에, 계약이 끝나기 전부터 준비하는 것이 중요합니다.
        </PBody>
        <PBody>
          <strong className="font-semibold">공유물분할.</strong> 상속·공동투자 등으로 얽힌 공동 소유를
          정리하는 절차입니다. 협의가 되지 않아도 소송을 통해 분할은 반드시 이루어지며, 어떤 방법으로
          나뉘는지가 다툼이 됩니다.
        </PBody>
        <PBody>
          <strong className="font-semibold">지상물매수청구·토지인도.</strong> 건물이나 수목의 소유를
          목적으로 한 토지 임대차가 끝나면서 생기는 분쟁이 대표적입니다. 지상물을 매수해 달라는 청구와
          토지를 돌려달라는 청구가 맞서는 사건으로, 토지 소유자와 지상물 소유자 어느 쪽이든 다룹니다.
        </PBody>
        <PBody>
          <strong className="font-semibold">취득시효.</strong> 오랜 기간의 점유를 근거로 소유권을
          다투는 사건입니다. 소유의 의사로 점유했는지(자주점유)와 점유 기간에 대한 입증이 핵심입니다.
        </PBody>
        <PBody>
          <strong className="font-semibold">지상권·법정지상권.</strong> 토지와 건물의 소유자가 다를
          때의 권리관계를 다룹니다. 건물 철거 청구와 맞물리는 경우가 많습니다.
        </PBody>
        <PBody>
          <strong className="font-semibold">분양권·분양계약 분쟁.</strong> 계약 해제, 지위 양도,
          시행사·시공사와의 분쟁을 다룹니다.
        </PBody>
        <PBody>
          <strong className="font-semibold">매매계약 분쟁.</strong> 이행 청구, 계약 해제,
          계약금·위약금을 다툽니다.
        </PBody>
      </PSection>

      {/* §6 FAQ */}
      {/* 이 분야의 성공사례 — field 일치 최대 3건(featured 우선), 0건 시 미렌더링 */}
      <PracticeCases cases={cases} field="real-estate" />

      <PSection title="자주 묻는 질문" lead="상담 전에 가장 많이 물으시는 것들입니다.">
        <FaqAccordion
          items={[
            {
              q: '보증금을 못 받았는데 이사를 가야 합니다. 어떻게 하나요?',
              a: '이사 전에 임차권등기명령을 신청하고, 등기가 완료된 것을 확인한 뒤에 이사와 전입신고를 옮기는 것이 순서입니다. 그래야 기존의 대항력과 우선변제권이 유지됩니다. 임차권등기명령 자체는 정형화된 절차라 직접 신청하시는 경우도 많습니다. 이후의 반환 청구까지 필요한 사건인지는 상담에서 구분해 드립니다.',
            },
            {
              q: '임차인이 월세를 연체하고 나가지 않습니다. 짐을 빼도 되나요?',
              a: '안 됩니다. 임대인이 임의로 짐을 빼거나 잠금장치를 바꾸면 오히려 다른 법적 문제를 발생시킬 수 있습니다. 명도는 소송과 집행 절차로 진행해야 하고, 소송 전에 점유이전금지가처분을 해두는 것이 보통입니다. 연체 사실의 정리부터 시작합니다.',
            },
            {
              q: '공동 명의 부동산인데 상대방이 협조하지 않습니다. 정리할 방법이 있나요?',
              a: '공유자는 원칙적으로 언제든 분할을 청구할 수 있고, 분할 자체는 반드시 이루어집니다. 원칙은 현물분할입니다. 면적으로 나누는 방법이 기본이고, 일부 공유자가 부동산을 갖는 대신 다른 공유자에게 지분의 적정한 가격을 배상하는 방법도 현물분할의 하나로 인정됩니다. 현물로 나누기 어려운 경우에는 경매를 통한 대금분할로 정리됩니다. 어떤 방법이 될지는 부동산의 종류와, 토지라면 지분에 해당하는 면적·위치 등을 고려해 정해집니다. 등기부를 기준으로 상담에서 확인해 드립니다.',
            },
            {
              q: '상가 권리금은 보호받을 수 있나요?',
              a: '임대인이 새 임차인과의 권리금 계약을 정당한 사유 없이 방해한 경우에는 손해배상을 청구할 수 있습니다. 다만 신규 임차인을 주선하는 등 갖춰야 할 요건들이 있고, 이 요건의 충족 여부가 결과를 가릅니다. 계약 종료가 다가온다면 그 전에 준비를 시작하는 것이 중요합니다.',
            },
            {
              q: '매매 계약을 파기하고 싶습니다. 계약금은 어떻게 되나요?',
              a: '이행에 착수하기 전이라면, 매수인은 계약금을 포기하고 매도인은 계약금의 배액을 돌려주며 계약을 해제할 수 있는 것이 원칙입니다. 다만 이미 이행이 시작되었는지, 계약서에 다른 약정이 있는지에 따라 달라지므로 계약서를 보고 판단해야 합니다.',
            },
            {
              q: '상담만 받고 결정해도 되나요?',
              a: '네. 상담 후 진행하지 않기로 정하셔도 됩니다. 먼저 상황을 정확히 아는 것이 시작입니다.',
            },
          ]}
        />
      </PSection>

      {/* §8 수임료 — cert 줄 포함 (마스터 플랜 2-1: 부동산 소송=민사소송) */}
      <PSection title="수임료" lead="비용을 처음부터 알려드립니다.">
        <FeeBox
          amount="착수금 300만 원부터"
          promise="승산이 낮은 소송은 권하지 않습니다. 계약서와 사실관계를 본 뒤, 가능한 결과부터 말씀드립니다."
          cert
        >
          <FeeText>
            분쟁 유형과 다투는 금액에 따라 달라집니다. 임차권등기명령 등 보전 절차는 그보다 적은
            비용으로 진행되는 경우도 있습니다. 정확한 금액은 사건 검토 후 안내드리고, 진행 중에 갑자기
            늘어나지 않습니다.
          </FeeText>
        </FeeBox>
        <MoreLink href="/fees">수임료 자세히 보기 →</MoreLink>
      </PSection>
      {/* §9 도구·글 — 가이드 frontmatter와 스마트 도구에서 빌드 시 자동 생성 (지침 작업 5) */}
      <PracticeResources field="real-estate" />

      {/* §10 CTA */}
      <PracticeCta
        lead={
          <>
            먼저 상황을 정확히 아는 것이 시작입니다.
            <br />
            진행 여부는 그다음에 정하셔도 됩니다.
          </>
        }
      />
    </>
  );
}
