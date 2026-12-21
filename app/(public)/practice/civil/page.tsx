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

const description =
  '평택에서 대여금·물품대금 회수와 민사소송 방어를 상담합니다. 회수 가능성, 소장이나 지급명령을 받았을 때 확인할 자료와 소송 비용을 안내합니다.';

export const metadata: Metadata = {
  title: { absolute: '평택 민사소송 변호사 | 대여금·채권 회수 | 법무법인 명' },
  description,
  openGraph: {
    url: './',
    title: '평택 민사소송 변호사 | 대여금·채권 회수 | 법무법인 명',
    description,
  },
  alternates: { canonical: '/practice/civil' },
};

const situations = [
  { text: '빌려준 돈을 받지 못하고 있다, 연락이 끊겼다', href: '/guides/civil/loan-recovery' },
  { text: '물품대금·용역대금이 계속 미뤄지고 있다', href: '/guides/civil/goods-payment' },
  { text: '계약이 일방적으로 파기되어 손해를 입었다' },
  { text: '보증금·투자금을 돌려받지 못하고 있다' },
  { text: '법원에서 소장이나 지급명령서를 받았다', href: '/guides/civil/when-sued', grp: true },
  { text: '청구 금액에 이미 지급했거나 합의한 부분이 포함돼 있다' },
];

export default async function CivilPage() {
  const cases = getAllCases();

  return (
    <>
      <PracticeHeader
        crumb="민사 소송"
        title="민사 소송"
        sub="받을 수 있는지부터 확인하는 것이 시작입니다."
      />

      {/* §2 도입 */}
      <PSection>
        <PBody>
          빌려준 돈이나 납품대금을 받지 못했을 때는 청구할 금액과 실제로 회수할 수 있는 금액을
          함께 생각해야 합니다. 소송에 드는 비용과 시간도 그 판단에 들어갑니다.
        </PBody>
        <PBody>
          차용증이나 계약서가 없더라도 이체 내역, 발주서, 납품 기록, 상대방이 지급을 약속한
          메시지를 살펴볼 수 있습니다. 이미 받은 금액과 상대방의 재산에 관해 알고 계신 내용을
          알려 주시면 회수 방법과 소송의 실익을 검토합니다.
        </PBody>
        <PBody>
          반대로 청구를 받았다면 상대방이 주장하는 금액 중 어디까지 인정하고 무엇을 다투는지
          구분합니다. 법원 서류가 도착한 날짜를 적어 두고, 대금을 지급했거나 물품을 반품한
          기록이 있다면 함께 준비해 주세요.
        </PBody>
        <PBody className="!text-sm !text-[#8a6f4d]">
          <Link href="#sued" className="text-brand-gold font-medium hover:underline">
            소장·지급명령을 받았을 때 대응 순서 보기 →
          </Link>
        </PBody>
      </PSection>

      {/* §3 이런 상황이라면 */}
      <PSection title="이런 상황이라면" lead="하나라도 해당된다면, 이 페이지가 도움이 됩니다.">
        <SituationList items={situations} />
      </PSection>

      {/* §4 타임라인 (받을 돈이 있는 분 기준) */}
      <PSection
        title="받을 돈은 이렇게 회수합니다"
        lead="받을 분 기준의 절차입니다. 소장을 받으신 분은 아래 별도 안내를 보세요."
      >
        <ProcedureTimeline
          steps={[
            {
              title: '사전 검토',
              desc: '청구 근거, 증거, 소멸시효를 확인하는 단계입니다.',
              can: '할 수 있는 것 — 이체 기록·대화 내역 등 증거 정리. 재산 은닉이 우려되면 가압류 등 보전조치 검토(필요한 경우).',
            },
            {
              title: '소송 전 청구',
              desc: '내용증명으로 지급을 요구하거나, 다툼이 크지 않은 사건은 지급명령을 신청합니다. 소송보다 빠르고 비용이 적습니다.',
              can: '할 수 있는 것 — 내용증명 발송, 지급명령 신청. 상대방이 이의하지 않으면 지급명령만으로 확정됩니다.',
            },
            {
              title: '소송 제기와 변론',
              desc: '소장을 제출하고, 서면과 증거로 다투는 단계입니다. 조정으로 마무리되는 사건도 있습니다.',
              can: '할 수 있는 것 — 주장·증거 제출, 사실조회·감정신청·문서송부촉탁 등 객관적 증거 확보, 조정 협의.',
            },
            {
              title: '판결',
              desc: '법원이 청구를 받아들일지 판단합니다.',
              can: '할 수 있는 것 — 결과에 따라 항소 여부 판단(기간 내).',
            },
            {
              title: '강제집행',
              desc: '판결이 확정되어도 상대방이 지급하지 않으면, 재산을 찾아 집행해야 합니다. 상대방의 재산은 소송 전에 확인할 법적인 방법이 없어, 이 단계에서 재산명시·재산조회로 확인합니다. 채무불이행자명부 등재와 계좌 압류는 상대방의 금융거래에 실질적인 제약을 만들어, 버티던 상대방이 지급에 나서는 계기가 되기도 합니다.',
              can: '할 수 있는 것 — 재산명시·재산조회 신청, 채무불이행자명부 등재, 예금·급여·부동산 등에 대한 압류와 추심.',
            },
          ]}
          close="판결문은 끝이 아니라 회수의 시작입니다. 그리고 당장 회수가 어렵더라도, 판결을 확보해 두면 상대방에게 자력이 생겼을 때 집행할 수 있습니다."
        />
      </PSection>

      {/* §5 소장을 받으셨다면 (#sued 앵커 — 상황 라우팅 4행 도착 지점) */}
      <PSection
        id="sued"
        tinted
        title="소장이나 지급명령서를 받으셨다면"
        lead="가장 중요한 것은 기한입니다."
      >
        <PBody>
          소장을 받으면 30일 안에 답변서를 내야 합니다. 아무 대응을 하지 않으면 상대방의 주장이 그대로
          인정되어 판결이 날 수 있습니다(무변론 판결). 지급명령서는 받은 날부터 2주 안에 이의신청을
          해야 하고, 지나면 그대로 확정됩니다.
        </PBody>
        <PBody>
          기한 안에만 대응하면, 다툴 수 있는 사건은 충분히 다툴 수 있습니다. 청구가 부당한 부분, 이미
          갚은 부분, 소멸시효가 지난 부분을 가려내는 것부터 시작합니다.
        </PBody>
        <PBody className="!font-medium !text-brand-dark">
          서류를 받은 날짜를 확인하시고, 기한이 임박했다면 그 사실부터 알려주세요. 순서를 정해
          드립니다.
        </PBody>
      </PSection>

      {/* §6 FAQ */}
      {/* 이 분야의 성공사례 — field 일치 최대 3건(featured 우선), 0건 시 미렌더링 */}
      <PracticeCases cases={cases} field="civil" />

      <PSection title="자주 묻는 질문" lead="상담 전에 가장 많이 물으시는 것들입니다.">
        <FaqAccordion
          items={[
            {
              q: '꼭 소송까지 가야 하나요?',
              a: '아닙니다. 내용증명으로 해결되는 경우도 있고, 다툼이 크지 않으면 지급명령이 소송보다 빠르고 저렴합니다. 소송 중에도 조정으로 마무리되는 사건이 많습니다. 사건에 맞는 방법부터 정하는 것이 순서입니다.',
            },
            {
              q: '차용증이 없는데도 받을 수 있나요?',
              a: '차용증이 없어도 계좌 이체 기록, 대화 내역, 통화 녹음 등으로 빌려준 사실을 입증할 수 있는 경우가 많습니다. 무엇이 있는지에 따라 가능성이 달라지므로, 가지고 계신 자료를 기준으로 상담에서 확인해 드립니다.',
            },
            {
              q: '상대방이 재산이 없다는데, 소송이 의미가 있나요?',
              a: '먼저 알아두실 것이 있습니다. 상대방의 재산은 소송 전에 확인할 법적인 방법이 없습니다. 재산명시·재산조회 같은 확인 절차는 판결을 받은 뒤에야 쓸 수 있습니다. 그래서 재산 유무를 모르는 상태로 진행하는 경우도 많고, 지금은 자력이 없어 보여도 판결을 확보해 두면 나중에 자력이 생겼을 때 집행할 수 있습니다. 회수만이 목적이 아닌 소송도 있습니다. 또한 채무불이행자명부 등재나 계좌 압류가 만드는 실질적인 제약이, 재산이 없다던 상대방을 지급으로 이끄는 경우도 있습니다. 무엇을 얻으려는 소송인지부터 상담에서 함께 정리해 드립니다.',
            },
            {
              q: '이기면 소송 비용은 상대방이 부담하나요?',
              a: '승소하면 인지대·송달료 등 소송비용은 패소한 쪽이 부담하는 것이 원칙이고, 변호사 보수도 법원 규칙이 정한 한도 안에서 상환받을 수 있습니다. 다만 실제 지출한 보수 전액이 아니라 한도 내 금액이라는 점은 미리 알아두시는 것이 좋습니다.',
            },
            {
              q: '시간이 얼마나 걸리나요?',
              a: '사건마다 다릅니다. 지급명령은 상대방이 이의하지 않으면 수 주 안에 확정되기도 하고, 소송으로 다투는 사건은 통상 수개월에서 그 이상 걸립니다. 사건 내용을 보면 대략의 흐름을 말씀드릴 수 있습니다.',
            },
            {
              q: '상담만 받고 결정해도 되나요?',
              a: '네. 상담 후 진행하지 않기로 정하셔도 됩니다. 먼저 상황을 정확히 아는 것이 시작입니다.',
            },
          ]}
        />
      </PSection>

      {/* §8 수임료 */}
      <PSection title="수임료" lead="비용을 처음부터 알려드립니다.">
        <FeeBox
          amount="착수금 300만 원부터"
          promise="승산이 낮은 소송은 권하지 않습니다. 다만 소송의 목적은 당장의 회수만이 아닐 수 있어 — 판결 확보, 원칙적인 대응까지 — 무엇을 위한 소송인지부터 함께 정리해 드립니다."
          cert
        >
          <FeeText>
            청구 금액과 입증 난이도에 따라 달라집니다. 지급명령 등 소송 전 절차는 그보다 적은 비용으로
            진행되는 경우도 있습니다. 정확한 금액은 사건 검토 후 안내드리고, 진행 중에 갑자기 늘어나지
            않습니다.
          </FeeText>
        </FeeBox>
        <MoreLink href="/fees">수임료 자세히 보기 →</MoreLink>
      </PSection>
      {/* §9 도구·글 — 가이드 frontmatter와 스마트 도구에서 빌드 시 자동 생성 (지침 작업 5) */}
      <PracticeResources field="civil" situations={situations} />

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
