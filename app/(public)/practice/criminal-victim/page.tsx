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
import { PracticeResources } from '../../../../components/practice/PracticeResources';
import { getAllCases } from '../../../../lib/cases';
import { PracticeCases } from '../../../../components/practice/PracticeCases';

export const revalidate = 300;

const description =
  '평택에서 사기 등 범죄 피해자의 고소대리와 불송치·불기소 대응을 상담합니다. 피해 증거와 합의 제안, 피해금 회수 방법을 함께 검토합니다.';

export const metadata: Metadata = {
  title: { absolute: '형사 고소·피해자 대응 | 평택 법무법인 명' },
  description,
  openGraph: {
    url: './',
    title: '형사 고소·피해자 대응 | 평택 법무법인 명',
    description,
  },
  alternates: { canonical: '/practice/criminal-victim' },
};

export default function CriminalVictimPage() {
  const cases = getAllCases();
  return (
    <>
      <PracticeHeader
        crumb={
          <>
            형사 변호 <b className="text-brand-gold font-medium">›</b> 피해자·고소 대응
          </>
        }
        title="형사 피해자·고소 대응"
        sub="고소는 접수보다 준비가 중요합니다."
      />

      {/* §2 도입 */}
      <PSection>
        <PBody>
          피해를 입은 뒤 고소를 고민하실 때는 어떤 일이 있었고 그중 무엇을 자료로 확인할 수
          있는지부터 살펴봅니다. 사기 피해라면 돈을 보내기 전에 상대방이 한 말과 실제 이체 내역을
          날짜순으로 맞춰 보는 것이 좋습니다.
        </PBody>
        <PBody>
          상담에서는 고소를 진행할 실익과 증거가 더 필요한 부분을 설명드립니다. 피해금을 돌려받는
          일이 중요하다면 상대방의 변제 내역과 합의 제안을 확인하고, 민사상 청구도 함께 검토합니다.
        </PBody>
        <PBody>
          이미 불송치나 불기소 통지를 받으셨다면 결정 이유가 적힌 서류와 통지를 받은 날짜,
          앞서 제출한 자료를 준비해 주세요. 결정에서 어떤 부분을 다퉈볼 수 있을지 살펴봅니다.
        </PBody>
        <PBody className="!text-sm !text-[#8a6f4d]">
          경찰 조사를 받는 입장이시라면{' '}
          <Link href="/practice/criminal" className="text-brand-gold font-medium hover:underline">
            형사 변호 안내
          </Link>
          에서 확인하실 수 있습니다.
        </PBody>
      </PSection>

      {/* §3 이런 상황이라면 */}
      <PSection title="이런 상황이라면" lead="하나라도 해당된다면, 이 페이지가 도움이 됩니다.">
        <SituationList
          items={[
            { text: '돈을 보냈는데 연락이 끊겼다, 사기를 당한 것 같다', href: '/guides/criminal-victim/fraud-complaint' },
            { text: '폭행·상해 피해를 입었다' },
            { text: '협박이나 스토킹이 계속되고 있다', href: '/guides/criminal-victim/stalking-victim' },
            { text: '고소를 해야 할지, 해도 되는 일인지 판단이 서지 않는다' },
            { text: '불송치 또는 불기소 통지를 받았다', href: '/guides/criminal-victim/appeal-non-prosecution', grp: true },
            { text: '가해자 측에서 합의를 제안해 왔다', href: '/guides/criminal-victim/settlement-for-victims' },
          ]}
        />
      </PSection>

      {/* §4 고소 절차 타임라인 */}
      <PSection title="고소하면 이렇게 진행됩니다" lead="단계마다 고소인이 할 수 있는 것이 있습니다.">
        <ProcedureTimeline
          steps={[
            {
              title: '고소 준비',
              desc: '있었던 일을 시간 순서로 정리하고 증거를 모으는 단계입니다.',
              can: '할 수 있는 것 — 고소장의 사실관계 구성과 증거 정리. 사건의 방향이 사실상 여기서 정해집니다.',
            },
            {
              title: '고소장 접수와 고소인 조사',
              desc: '경찰에 고소장이 접수되면 고소인 진술 조사가 진행됩니다.',
              can: '할 수 있는 것 — 진술 준비, 추가 증거 제출. 변호사가 조사에 동석할 수 있습니다.',
            },
            {
              title: '수사 진행',
              desc: '상대방(피의자) 조사가 이뤄집니다. 고소인 입장에서 가장 답답한 구간입니다.',
              can: '할 수 있는 것 — 보완 증거와 의견서 제출. 대질 신문 대비(필요한 경우).',
            },
            {
              title: '송치 / 불송치 결정',
              desc: '경찰이 사건을 검사에게 보낼지(송치), 자체 종결할지(불송치) 결정합니다.',
              can: '할 수 있는 것 — 불송치 결정에는 통지받은 날부터 3개월 안에 이의신청을 할 수 있습니다. 이의신청이 있으면 사건은 검사에게 송치됩니다.',
            },
            {
              title: '검사 처분과 재판',
              desc: '검사가 기소 여부를 결정하고, 기소되면 재판이 진행됩니다.',
              can: '할 수 있는 것 — 불기소 처분에는 항고 등 불복 절차가 있습니다. 재판에서는 피해 배상을 함께 청구하는 배상명령 신청을 검토할 수 있습니다.',
            },
          ]}
          close="고소인에게도 단계마다 쓸 수 있는 절차상 권리가 있습니다. 몰라서 지나치는 경우가 많을 뿐입니다."
        />
      </PSection>

      {/* §5 형사·민사 통합 (앵커 섹션) */}
      <PSection
        tinted
        title="처벌만으로 돈은 돌아오지 않습니다"
        lead="형사 고소와 민사 회수는 별개의 절차입니다."
      >
        <PBody>
          사기·횡령처럼 재산 피해가 있는 사건에서, 상대방이 처벌을 받는 것과 피해금을 돌려받는 것은
          별개의 문제입니다. 고소만으로 돈이 돌아오지는 않습니다.
        </PBody>
        <PBody>
          그렇다고 민사소송을 무조건 함께 진행하는 것이 답도 아닙니다. 상대방의 재산 상태에 따라 비용만
          쓰고 회수하지 못하는 경우도 있고, 형사 절차의 결과를 본 뒤에 민사를 판단하는 것이 나은 사건도
          많습니다.
        </PBody>
        <PBody>
          그래서 필요한 것은 진행 방식에 대한 판단입니다. 지금 민사를 함께 시작할 실익이 있는지, 형사
          결과를 보고 순서대로 갈지, 가압류 같은 보전조치가 의미 있는 사건인지 — 사건마다 답이
          다릅니다.
        </PBody>
        <PBody className="!font-medium !text-brand-dark">
          법무법인 명은 형사와 민사 양쪽의 관점에서 이 판단부터 함께 합니다. 형사와 민사가 얽힌 사건도
          한 곳에서 처리됩니다.
        </PBody>
      </PSection>

      {/* §6 FAQ */}
      {/* 이 분야의 성공사례 — field 일치 최대 3건(featured 우선), 0건 시 미렌더링 */}
      <PracticeCases cases={cases} field="criminal-victim" />

      <PSection title="자주 묻는 질문" lead="상담 전에 가장 많이 물으시는 것들입니다.">
        <FaqAccordion
          items={[
            {
              q: '고소를 하려면 무엇을 준비해야 하나요?',
              a: '있었던 일을 시간 순서로 정리한 메모와, 가지고 계신 자료(대화 내역, 이체 기록, 사진 등)면 충분합니다. 정리되어 있지 않아도 됩니다. 무엇이 증거가 되는지는 상담에서 함께 확인합니다.',
            },
            {
              q: '증거가 부족한 것 같은데 고소할 수 있나요?',
              a: '고소 시점에 모든 증거가 갖춰져 있어야 하는 것은 아닙니다. 수사 과정에서 확보되는 증거도 있습니다. 다만 지금 무엇이 있고 무엇이 없는지에 따라 고소장의 구성이 달라지기 때문에, 부족하다고 접지 마시고 먼저 확인해 보시길 권합니다.',
            },
            {
              q: '고소하면 상대방이 알게 되나요? 보복이 걱정됩니다.',
              a: '수사가 시작되면 상대방은 피의자 조사 과정에서 고소 사실을 알게 됩니다. 보복이 우려되는 구체적 사정이 있다면 조사 단계에서 그 사정을 진술로 남기고, 상황에 따라 접근금지 등 필요한 조치를 검토할 수 있습니다. 걱정되는 사정을 상담에서 먼저 말씀해 주세요.',
            },
            {
              q: '가해자 측에서 합의를 제안해 왔는데, 받아들여야 하나요?',
              a: '정답이 정해져 있지 않습니다. 처벌과 회복 중 무엇이 우선인지, 제안된 금액이 피해에 상응하는지에 따라 판단이 달라집니다. 한 가지는 분명합니다. 합의서 문구에 따라 이후 민사 청구가 막힐 수 있으므로, 서명 전에 문구 검토를 권합니다.',
            },
            {
              q: '민사소송도 같이 진행해야 하나요?',
              a: '사건마다 다릅니다. 상대방의 재산 상태에 따라 함께 진행할 실익이 없는 경우도 있고, 형사 절차의 결과를 본 뒤에 민사를 진행하는 것이 나은 경우도 있습니다. 상담에서 어느 쪽이 유리한지부터 검토해 드립니다.',
            },
            {
              q: '고소했다가 오히려 무고로 몰리지는 않나요?',
              a: '무고는 사실관계를 거짓으로 꾸며 고소한 경우에 성립합니다. 있었던 사실을 그대로 적었다면, 그 행위가 죄가 되는지에 대한 판단이 수사기관과 달라 불송치나 불기소로 끝나더라도 무고가 되지 않습니다. 즉 사실에 거짓이 있는지와, 죄의 성립에 대한 의견이 갈리는지는 구분해서 판단해야 합니다. 고소장 단계에서 사실과 평가를 정확히 나눠 정리하는 것이 중요한 이유입니다.',
            },
            {
              q: '상담만 받고 결정해도 되나요?',
              a: '네. 상담 후 고소하지 않기로 정하셔도 됩니다. 먼저 상황을 정확히 아는 것이 시작입니다.',
            },
          ]}
        />
      </PSection>

      {/* §7 성공사례 — 피해자 측 사례 태깅 확정 전까지 미표시 (사용자 확정: 숨김) */}

      {/* §8 수임료 */}
      <PSection title="수임료" lead="비용을 처음부터 알려드립니다.">
        <FeeBox
          amount="착수금 400~1,000만 원"
          promise="상담 후 고소의 실익이 낮다고 판단되면, 그렇게 말씀드립니다."
          cert
        >
          <FeeText>
            고소 대리 단독인지, 민사 절차를 병행하는지 등 사건 내용에 따라 달라집니다. 정확한 금액은
            사건 검토 후 안내드리고, 진행 중에 갑자기 늘어나지 않습니다.
          </FeeText>
        </FeeBox>
        <MoreLink href="/fees">수임료 자세히 보기 →</MoreLink>
      </PSection>
      {/* §9 도구·글 — 가이드 frontmatter와 스마트 도구에서 빌드 시 자동 생성 (지침 작업 5) */}
      <PracticeResources field="criminal-victim" />

      {/* §10 CTA */}
      <PracticeCta
        lead={
          <>
            먼저 상황을 정확히 아는 것이 시작입니다.
            <br />
            고소 여부는 그다음에 정하셔도 됩니다.
          </>
        }
      />
    </>
  );
}
