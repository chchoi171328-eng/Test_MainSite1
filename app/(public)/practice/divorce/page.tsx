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
  '평택 이혼 상담을 앞두고 준비할 재산·대출·양육 자료와 이혼 소장을 받았을 때 확인할 내용을 안내합니다. 재산분할, 양육권·양육비, 위자료와 상간자 소송을 다룹니다.';

export const metadata: Metadata = {
  title: { absolute: '평택 이혼 변호사 | 재산분할·양육권 | 법무법인 명' },
  description,
  openGraph: {
    url: './',
    title: '평택 이혼 변호사 | 재산분할·양육권 | 법무법인 명',
    description,
  },
  alternates: { canonical: '/practice/divorce' },
};

const childSupportPath = '/tools#child-support-calculator';
const situations = [
  { text: '이혼을 고민 중인데, 아직 확신이 서지 않는다', href: '/guides/divorce/divorce-preparation' },
  { text: '배우자가 이혼을 요구했거나 법원에서 이혼 소장을 받았다', href: '/guides/divorce/divorce-procedure' },
  { text: '혼인 중 마련한 집과 대출을 어떻게 나눌지 막막하다', href: '/guides/divorce/property-division' },
  { text: '아이를 누가 키울지, 양육비를 어떻게 정할지 합의가 안 된다', href: '/guides/divorce/custody-support' },
  { text: '협의를 해봤지만 같은 얘기만 반복되고 결론이 없다' },
  { text: '배우자의 외도로 상간자 소송을 고민하고 있다', href: '/guides/divorce/adultery-claim' },
  { text: '배우자가 재산을 처분하거나 빼돌릴까 걱정된다' },
  { text: '이혼 후 양육비를 받지 못하고 있다', grp: true },
  { text: '재산분할·위자료가 이행되지 않고 있다' },
];

export default async function DivorcePage() {
  const cases = getAllCases();

  return (
    <>
      <PracticeHeader
        crumb={
          <>
            가사(이혼·상속) <b className="text-brand-gold font-medium">›</b> 이혼
          </>
        }
        title="이혼"
        sub="지금 결정하지 않으셔도 됩니다. 권리부터 파악하세요."
      />

      {/* §2 도입 */}
      <PSection>
        <PBody>
          이혼을 결정하기 전에도 상담하실 수 있습니다. 배우자와 어떤 점까지 합의했고 어디에서
          의견이 갈리는지 말씀해 주세요. 아직 배우자에게 말을 꺼내지 못하셨다면 가장 걱정되는
          문제부터 이야기하셔도 됩니다.
        </PBody>
        <PBody>
          재산분할은 집과 예금, 대출이 언제 어떻게 생겼는지부터 살펴봅니다. 자녀가 있다면
          지금까지 누가 주로 돌봤는지, 앞으로 어디에서 생활하고 양육비를 어떻게 부담할지
          함께 정리합니다. 상대방의 재산을 정확히 모르셔도 아는 범위에서 시작할 수 있습니다.
        </PBody>
        <PBody>
          이혼 소장을 받으셨다면 소장과 첨부서류, 받은 날짜를 먼저 확인합니다. 이혼 자체에 대한
          입장과 재산분할·위자료·양육에 관한 상대방의 요구를 나눠 대응 방향을 검토합니다.
        </PBody>
        {/* 상속 분기 라인 — 배포 실측 후 복원 결정 (마스터 플랜 1-3, UX 수정 3) */}
        <PBody className="!text-sm !text-[#8a6f4d]">
          상속 문제로 오신 분은{' '}
          <Link href="/practice/inheritance" className="text-brand-gold font-medium hover:underline">
            상속 안내
          </Link>
          에서 확인하실 수 있습니다.
        </PBody>
      </PSection>

      {/* §3 이런 상황이라면 */}
      <PSection title="이런 상황이라면" lead="하나라도 해당된다면, 이 페이지가 도움이 됩니다.">
        <SituationList items={situations} />
      </PSection>

      {/* §4 이혼 절차 타임라인 */}
      <PSection title="이혼은 이렇게 진행됩니다" lead="모든 이혼이 소송까지 가는 것은 아닙니다.">
        <ProcedureTimeline
          steps={[
            {
              title: '상황 정리와 준비',
              desc: '혼인 기간의 재산 내역, 양육 환경, 혼인 파탄의 사정을 정리하는 단계입니다. 협의를 이미 시작하셨더라도 이 정리가 되어 있지 않다면, 순서상 여기가 먼저입니다.',
              can: '할 수 있는 것 — 이혼사유, 양육권, 재산분할 관련 사실관계와 자료의 확인·정리. 이 준비의 수준이 이후 모든 단계의 결과에 영향을 줍니다.',
            },
            {
              title: '협의이혼',
              desc: '재산분할·양육 조건에 합의가 되면, 법원 확인을 거쳐 협의로 이혼할 수 있습니다.',
              can: '할 수 있는 것 — 협의할 항목(재산분할·양육자·양육비·면접교섭)의 정리, 합의 조건의 적정성 검토, 합의서 작성. 서면으로 남기지 않은 합의는 나중에 다툼이 됩니다.',
            },
            {
              title: '소송 제기와 공방',
              desc: '협의가 되지 않으면 소송을 제기합니다. 이혼사유, 양육, 재산분할에 관한 주장과 자료를 서면으로 주고받으며 사건의 내용이 드러나는 단계입니다. 이 과정에서 양육이나 위자료가 다투어지면 법원의 가사조사를, 재산분할이 다투어지면 재산명시 절차를 거치게 되기도 합니다.',
              can: '할 수 있는 것 — 이혼사유의 입증, 상대방 재산에 대한 조회 신청, 기여도 입증, 양육 환경 소명. 필요한 경우 사전처분·보전처분 신청.',
            },
            {
              title: '조정',
              desc: '공방으로 쟁점과 자료가 정리되면, 대체로 소송 막바지에 법원이 조정을 시도합니다. 드러난 내용을 바탕으로 합의를 조율하는 자리입니다.',
              can: '할 수 있는 것 — 조정안의 유불리 검토와 협의. 조정이 성립하면 판결 없이 종결되고, 확정판결과 같은 효력이 있습니다.',
            },
            {
              title: '판결과 이행',
              desc: '조정이 되지 않으면 법원이 이혼 여부와 재산분할, 위자료, 양육자·양육비를 판결로 정합니다. 판결·조정의 내용이 실제로 이행되어야 끝나는 일입니다.',
              can: '할 수 있는 것 — 결과에 따라 항소 여부 판단(기간 내). 양육비를 받지 못하면 이행명령 신청, 또는 조정조서·판결문에 따른 강제집행.',
            },
          ]}
          close="어느 경로로 가든, 1단계의 준비가 결과를 만듭니다. 결정 전이라도, 협의가 이미 진행 중이라도 — 준비로 돌아오는 것이 얘기를 정리하는 길입니다."
        />
      </PSection>

      {/* §5 제거됨 — 상속은 별도 페이지(/practice/inheritance)로 분리 (마스터 플랜 1-3) */}

      {/* §6 FAQ */}
      {/* 이 분야의 성공사례 — field 일치 최대 3건(featured 우선), 0건 시 미렌더링 */}
      <PracticeCases cases={cases} field="divorce" />

      <PSection title="자주 묻는 질문" lead="상담 전에 가장 많이 물으시는 것들입니다.">
        <FaqAccordion
          items={[
            {
              q: '이혼을 아직 결정하지 못했는데, 상담해도 되나요?',
              a: '네. 오히려 결정 전의 상담이 가장 도움이 됩니다. 지금 상황에서 재산분할과 양육이 어떻게 되는지 알고 나면, 참을지 준비할지 진행할지 판단할 근거가 생깁니다. 상담 후 아무것도 진행하지 않으셔도 됩니다.',
            },
            {
              q: '배우자와 협의 중인데, 변호사 상담을 받으면 일이 커지지 않을까요?',
              a: '상담을 받았다는 사실이 상대방에게 알려지는 것은 아닙니다. 그리고 협의가 길어지는 이유는 다툴 것이 많아서라기보다, 무엇을 정해야 하는지 모른 채 이혼 여부만 반복해서 다투기 때문인 경우가 많습니다. 정해야 할 항목과 예상 범위를 알고 협의하면, 오히려 얘기가 정리되기도 합니다.',
            },
            {
              q: '배우자 모르게 상담할 수 있나요?',
              a: '네. 상담 사실과 내용은 변호사법상 비밀유지의무에 따라 보호됩니다. 연락 방법과 시간대도 편하신 방식으로 맞춰 드립니다.',
            },
            {
              q: '상대방이 이혼을 거부하면 어떻게 되나요?',
              a: '협의가 되지 않으면 재판상 이혼을 청구할 수 있습니다. 이때는 법이 정한 이혼 사유가 있는지가 쟁점이 되고, 사정에 따라 가능 여부와 방법이 달라지므로 구체적인 상황을 듣고 말씀드립니다.',
            },
            {
              q: '재산분할은 어떻게 정해지나요?',
              a: '혼인 중 함께 형성한 재산을 기여도에 따라 나누는 것이 원칙입니다. 명의가 누구인지보다, 그 재산이 만들어지는 데 얼마나 기여했는지가 기준입니다. 전업주부의 가사·양육 기여도 인정됩니다. 상대방 명의 재산의 파악이 관건인 경우가 많아, 소송에서는 금융거래정보·과세정보 조회 등 여러 방법으로 확인합니다.',
            },
            {
              q: '양육비는 어떻게 정해지나요?',
              a: (
                <>
                  부모 양쪽의 소득과 자녀의 나이를 기준으로, 법원의 양육비 산정기준표를 출발점 삼아
                  정해집니다. 대략의 수준은 저희 사이트의{' '}
                  <Link
                    href={childSupportPath}
                    className="text-brand-gold font-medium hover:underline"
                  >
                    양육비 계산기
                  </Link>
                  로 미리 확인해 보실 수 있습니다. 정해진 양육비를 받지 못하는 경우에는 이행명령을
                  신청할 수 있고, 조정조서나 판결문 자체가 집행의 근거가 되므로 상대방에게 재산이
                  있다면 강제집행도 할 수 있습니다.
                </>
              ),
              aText:
                '부모 양쪽의 소득과 자녀의 나이를 기준으로, 법원의 양육비 산정기준표를 출발점 삼아 정해집니다. 대략의 수준은 저희 사이트의 양육비 계산기로 미리 확인해 보실 수 있습니다. 정해진 양육비를 받지 못하는 경우에는 이행명령을 신청할 수 있고, 조정조서나 판결문 자체가 집행의 근거가 되므로 상대방에게 재산이 있다면 강제집행도 할 수 있습니다.',
            },
            {
              q: '상담만 받고 결정해도 되나요?',
              a: '네. 상담 후 진행하지 않기로 정하셔도 됩니다. 먼저 상황을 정확히 아는 것이 시작입니다.',
            },
          ]}
        />
      </PSection>

      {/* §8 수임료 — cert 줄 없음 (마스터 플랜 2-1: 이혼 페이지 미표기) */}
      <PSection title="수임료" lead="비용을 처음부터 알려드립니다.">
        <FeeBox
          amount="착수금 400~700만 원"
          promise="이혼을 권하지도, 말리지도 않습니다. 지금 상황에서 무엇을 지킬 수 있는지부터 말씀드립니다."
        >
          <FeeText>
            재산분할·양육권 쟁점 유무에 따라 달라집니다. 정확한 금액은 사건 검토 후 안내드리고, 진행
            중에 갑자기 늘어나지 않습니다.
          </FeeText>
        </FeeBox>
        <MoreLink href="/fees">수임료 자세히 보기 →</MoreLink>
      </PSection>
      {/* §9 도구·글 — 가이드 frontmatter와 스마트 도구에서 빌드 시 자동 생성 (지침 작업 5) */}
      <PracticeResources field="divorce" situations={situations} otherLinks={[childSupportPath]} />

      {/* §10 CTA */}
      <PracticeCta
        lead={
          <>
            먼저 상황을 듣겠습니다.
            <br />
            결정은 그다음에 하셔도 됩니다.
          </>
        }
      />
    </>
  );
}
