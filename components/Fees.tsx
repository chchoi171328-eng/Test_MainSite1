import React from 'react';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { ORG } from '../lib/organization';
import { CallLink } from './CallLink';
import { FeeBookingLink, FeeDetails } from './FeeDetails';

type FeeRow = { area: string; href: string; range: string };

const retainers: (FeeRow & { note: string })[] = [
  { area: '형사 변호', href: '/practice/criminal', range: '400~1,200만 원', note: '사건 단계와 사실관계 복잡도에 따라' },
  { area: '형사 피해자·고소', href: '/practice/criminal-victim', range: '400~1,000만 원', note: '고소 준비와 절차 대응 범위에 따라' },
  { area: '민사 소송', href: '/practice/civil', range: '300만 원부터', note: '청구금액과 입증 난이도에 따라' },
  { area: '부동산', href: '/practice/real-estate', range: '300만 원부터', note: '분쟁 유형과 다투는 금액에 따라' },
  { area: '건설·공사대금', href: '/practice/construction', range: '400만 원부터', note: '다투는 금액과 소송의 난이도에 따라' },
  { area: '이혼', href: '/practice/divorce', range: '400~700만 원', note: '재산분할·양육권 쟁점 유무에 따라' },
  { area: '상속 분쟁', href: '/practice/inheritance', range: '400만 원부터', note: '재산 규모와 쟁점에 따라' },
];

const flatFees: FeeRow[] = [
  { area: '상속포기', href: '/practice/inheritance#waiver', range: '10만 원' },
  { area: '한정승인', href: '/practice/inheritance#waiver', range: '100만 원' },
];

const advisory = { area: '시간당 자문', href: '/practice/corporate', range: '25만 원' };

function FeeTable({ title, rows, children }: {
  title: string;
  rows: FeeRow[];
  children?: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-1 border-b-2 border-[#192536] pb-2.5">
        <h2 className="font-sans text-lg font-bold md:text-xl">{title}</h2>
        <span className="text-[13px] text-slate-600">부가세 별도</span>
      </div>
      <table aria-label={title + ' (부가세 별도)'} className="w-full text-left text-[15px] tabular-nums md:text-base">
        <tbody>
          {rows.map(row => (
            <tr key={row.area} className="border-b border-slate-200 hover:bg-slate-50">
              <th scope="row" className="font-normal">
                <Link className="flex min-h-11 items-center py-2 hover:underline hover:underline-offset-4" href={row.href}>
                  {row.area}
                </Link>
              </th>
              <td className="whitespace-nowrap py-2 pl-2 text-right font-semibold">{row.range}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {children && <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600 md:text-sm">{children}</p>}
    </section>
  );
}

export function Fees() {
  return (
    <div className="mx-auto max-w-[940px] space-y-6 break-keep pb-10 tracking-tight text-[#192536] md:space-y-7 md:px-10 md:py-8">
      <section className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eee6dc] bg-[#f7f4ef] px-4 py-[18px] min-[360px]:px-[22px] md:border-b-0 md:border-l-[3px] md:border-[#b39063] md:py-5">
        <div className="w-full md:w-auto">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 md:gap-x-3">
            <h2 className="font-sans text-lg font-bold md:text-xl">상담료</h2>
            <span className="text-[13px] text-slate-600">60분 기준 · 부가세 포함</span>
            <strong className="ml-auto whitespace-nowrap text-xl min-[360px]:text-[23px] md:ml-0 md:text-2xl">15만 원</strong>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-slate-700 md:text-[15px]">
            상담이 30분 이내에 끝나면 <strong className="text-slate-900">10만 원</strong>입니다.
          </p>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <h3>전화상담</h3>
          <p>{ORG.phoneConsultationNotice}</p>
          <FeeBookingLink />
          <CallLink location="fees" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-normal hover:underline">
            <Phone size={17} aria-hidden="true" />{ORG.telephone}
          </CallLink>
        </div>
      </section>

      <div className="grid gap-y-6 px-4 min-[360px]:px-[22px] md:grid-cols-[1.15fr_1fr] md:gap-x-[6%] md:px-0">
        <FeeTable title="사건별 착수금" rows={retainers}>
          사건 검토 후 정확한 착수금을 안내합니다. 사건에 따라 성공보수를 별도로 약정할 수 있습니다.
        </FeeTable>
        <div className="flex flex-col gap-6 md:justify-between md:pb-12">
          <FeeTable title="정액 수임료" rows={flatFees}>
            한정승인 시 정리할 재산이 특별히 많으면 검토 후 조정 금액을 미리 안내합니다.
          </FeeTable>
          <FeeTable title="기업 자문료" rows={[advisory]} />
        </div>
      </div>

      <div className="grid border-t border-slate-300 px-4 min-[360px]:px-[22px] md:grid-cols-3 md:gap-x-7 md:border-0 md:px-0">
        <FeeDetails title="상담 범위와 예약 방법">
          <h3>대표변호사 직접 상담</h3>
          <p>사실관계와 자료를 확인하고 법적 쟁점과 대응 방향을 말씀드립니다. 사건 기록 검토와 자료 분석은 비용을 별도로 안내한 후 진행합니다.</p>
          <p>상담 후 승산이 낮다고 판단되면 수임을 권하지 않습니다.</p>
          <h3>사전 예약제</h3>
          <p>한국어와 영어 상담료는 같습니다. 온라인으로 상담을 신청하거나 사무실로 전화해 일정을 조율하실 수 있습니다.</p>
          <FeeBookingLink />
        </FeeDetails>
        <FeeDetails title="착수금 산정 기준과 성공보수">
          <h3>착수금 산정 기준</h3>
          <dl className="divide-y divide-slate-200 text-sm">
            {retainers.map(row => (
              <div key={row.area} className="py-2">
                <dt className="font-bold text-slate-900">{row.area}</dt>
                <dd>{row.note} 정합니다.</dd>
              </div>
            ))}
          </dl>
          <p>수임 후 추가 비용이 발생하는 경우와 발생하지 않는 경우를 계약 전에 미리 안내드립니다.</p>
          <h3>성공보수</h3>
          <p>민사·부동산·건설·가사 사건은 통상 다투는 금액의 1~10% 사이에서 정하며, 금액이 클수록 비율은 낮아집니다. 형사사건은 착수금 금액을 넘지 않는 범위에서 정합니다.</p>
          <p>간단한 사건은 성공보수를 약정하지 않기도 합니다. 통상 범위와 다르게 정해야 하는 경우에는 계약 전에 안내합니다.</p>
          <p>판결 금액이나 실제 회수 금액 등 어떤 결과를 성공으로 볼지와 보수 금액을 계약 전에 서면으로 확정합니다. 진행 중에 성공보수가 새로 생기거나 오르지 않습니다.</p>
          <p>상속포기·한정승인과 기업 자문에는 성공보수가 없습니다.</p>
        </FeeDetails>
        <FeeDetails title="기업 월 정기자문 안내">
          <h3>시간당 자문</h3>
          <p>계약서 검토·작성과 자문은 시간당 {advisory.range}(부가세 별도)입니다. 착수 전에 예상 시간과 총액을 먼저 안내드립니다. 대금·하도급·노무 등 기업 분쟁은 민사 소송 착수금 기준을 따릅니다.</p>
          <h3>월 정기자문</h3>
          <p>월 10·20·30시간 중 선택합니다. 법률 질의 응답과 문서 검토 중심의 자문에는 같은 시간당 요율을 적용합니다.</p>
          <p>내용증명·공문·계약서 작성과 영업일 기준 2일 내 긴급 회신까지 정기적으로 포함하면 범위에 따라 요율이 달라집니다. 계약 전에 서면으로 안내드립니다.</p>
          <p>약정 시간을 넘으면 같은 요율로 추가 정산하며 남은 시간은 이월되지 않습니다. 시간당 자문과 정기자문에는 성공보수가 없습니다.</p>
        </FeeDetails>
      </div>
    </div>
  );
}
