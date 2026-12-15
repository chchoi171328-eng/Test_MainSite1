import type { Metadata } from 'next';
import { PageHeader } from '../../../components/PageHeader';

export const metadata: Metadata = {
  title: '개인정보처리방침',
  description: '법무법인 명 한글 홈페이지의 상담 신청 정보, 방문 분석 및 광고 측정, 국외 이전과 이용자 권리에 관한 안내입니다.',
  alternates: { canonical: '/privacy' },
};

const linkStyle = 'text-brand-dark underline underline-offset-4 decoration-brand-gold break-words';

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="개인정보처리방침" />
      <article className="container mx-auto max-w-3xl px-6 py-12 md:px-12 md:py-16 text-base leading-7 text-gray-700 break-keep [overflow-wrap:anywhere]">
        <p className="text-sm font-medium text-gray-600">시행일 2026년 12월 15일 · www.sllaw.co.kr</p>
        <p className="mt-4">
          법무법인 명은 이 한글 홈페이지에서 상담을 신청할 때 보내 주시는 정보와 사이트를 이용할 때 자동으로 수집되는 정보를 아래와 같이 처리합니다.
          영문 홈페이지의 상담 방식과 보유 기간은 <a className={linkStyle} href="https://www.lsfp.co.kr/privacy" lang="en">English Privacy Policy</a>에서 확인할 수 있습니다.
        </p>
        <aside className="my-7 border-l-4 border-brand-gold bg-gray-50 p-5">
          온라인 상담에는 <strong>전화번호와 상담 내용</strong>이 필요합니다. 성함은 선택 사항입니다.
          방문 분석과 광고 측정은 신청서를 보내기 전에도 작동할 수 있습니다.
          온라인 양식을 이용하지 않고 <a className={linkStyle} href="tel:0316586100">031-658-6100</a>으로 직접 문의하실 수 있습니다.
        </aside>

        <div className="space-y-9 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-dark [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-3">
          <section>
            <h2>1. 상담 신청과 회신</h2>
            <p>상담 신청을 접수하고 요청 사항을 검토한 뒤 전화로 회신하기 위해 동의를 받아 전화번호, 상담 내용, 입력하신 성함을 처리합니다. 제출할 때 수집·이용 동의 여부를 확인합니다. 한글 신청서에는 이메일 주소 입력란이 없습니다. 이메일로 직접 연락하시면 발신 주소와 보내신 내용도 회신에 사용합니다.</p>
            <p>성함을 비워 두어도 접수할 수 있습니다. 동의를 거부하거나 필수 항목을 입력하지 않으면 온라인 신청이 어렵습니다. 주민등록번호, 계좌 비밀번호, 증거 원본과 불필요한 제3자의 개인정보는 적지 마세요.</p>
          </section>

          <section>
            <h2>2. 방문할 때 수집되는 정보</h2>
            <p>페이지를 열면 브라우저가 사이트 운영사와 아래 서비스에 접속합니다. 접속 시각, IP 주소, 방문 페이지와 유입 경로, 광고 클릭 식별자, 쿠키 식별자, 기기·브라우저·운영체제, 화면 크기 및 IP 주소로 추정한 지역 정보가 서비스별로 처리될 수 있습니다.</p>
            <p>서버는 스팸을 줄이기 위해 IP 주소별로 최근 10분간의 요청 횟수를 확인합니다. 접수·오류·차단 기록에 IP 주소와 처리 결과가 남을 수 있습니다.</p>
          </section>

          <section>
            <h2>3. 방문 분석과 광고 효과 측정</h2>
            <ul>
              <li><strong>Google 애널리틱스와 Google Ads</strong>　페이지 방문, 상담 작성 시작과 접수 완료, 전화·이메일·예약·영문 사이트 링크 클릭 등을 측정합니다. 분석 속성이 Google Ads와 연결돼 있어 전환 실적을 광고 입찰에 사용할 수 있습니다. 이 연결의 개인 맞춤 광고 기능과 Google 태그의 사용자 제공 데이터 수집 기능을 껐습니다. Google 애널리틱스에서 공개 페이지별 방문자 수, 실제 이용 시간과 상담 신청으로 이어진 경로를 분석합니다. 접수가 완료되면 신청 화면 직전에 본 사이트 내부 페이지의 경로를 기록하고, 확인할 수 없으면 신청 화면 경로를 기록합니다. 경로에서 법률 주제를 짐작할 수 있습니다. 사이트가 직접 보내는 분석 이벤트에는 임의의 검색어나 주소의 # 뒷부분을 넣지 않으며 광고 클릭 식별자가 포함될 수 있습니다.</li>
              <li><strong>네이버 주식회사</strong>　네이버 광고 전환 추적 도구가 유입 경로와 페이지 방문, 전화 버튼 클릭 및 상담 접수 완료를 측정합니다. 접수 시 같은 건이 두 번 집계되지 않도록 무작위로 만든 접수 식별자를 함께 보냅니다. 네이버는 전환 보고용 데이터를 2년간 보관한다고 안내합니다. <a className={linkStyle} href="https://ads.naver.com/help/faq/1215">네이버 전환 추적 안내</a></li>
            </ul>
            <p className="mt-3">상담 접수와 전화 클릭을 측정하는 이벤트에는 신청인의 성함, 전화번호, 상담 본문을 넣지 않습니다. Google 태그가 양식에서 연락처를 자동으로 찾아 광고와 대조하는 기능도 사용하지 않습니다. 개인 맞춤 광고를 꺼도 방문·클릭 정보와 쿠키 식별자 등은 별도 선택창 없이 처리될 수 있습니다. 전화 클릭은 실제 통화 성사나 통화 내용과 구분됩니다. 상담을 위한 수집·이용 동의의 범위에 맞춤형 광고는 포함되지 않습니다.</p>
          </section>

          <section>
            <h2>4. 업무 위탁, 외부 서비스와 국외 이전</h2>
            <p>사이트 운영과 상담 메일 전달에 아래 업체를 이용합니다. 브라우저나 서버가 인터넷을 통해 암호화된 연결로 정보를 전송하며, 미국에 있는 서버에서 정보가 처리될 수 있습니다.</p>
            <ul className="mt-3">
              <li><strong>Vercel Inc. (미국)</strong>　방문 시 사이트를 제공하고, 제출 시 미국 서버에서 신청 정보와 동의 여부를 검증해 메일 발송 서비스로 전달합니다. 접속·보안 기록은 서비스 운영과 장애·악용 대응에 필요한 기간 동안 처리됩니다. <a className={linkStyle} href="https://vercel.com/legal/privacy-notice">처리 안내</a> · <a className={linkStyle} href="mailto:privacy@vercel.com">privacy@vercel.com</a></li>
              <li><strong>EmailJS Pte. Ltd. (처리 국가 미국)</strong>　제출 시 전화번호, 상담 내용과 입력하신 성함을 법인 메일함에 전달합니다. 서비스에서 발송 이력을 저장하는 경우 요금제에 따라 7일 또는 30일간 보관합니다. <a className={linkStyle} href="https://www.emailjs.com/legal/privacy-policy/">처리 안내</a> · <a className={linkStyle} href="https://www.emailjs.com/contact-us/">문의</a></li>
              <li><strong>Google LLC (미국)</strong>　방문, 링크 클릭, 상담 작성 및 접수 시 위 방문·측정 정보를 분석과 광고 측정에 사용합니다. 약도 표시 시 Google 지도에도 IP 주소와 브라우저 등 접속 정보가 전송될 수 있습니다. 분석 정보의 보관 기간은 아래와 같으며 광고 및 지도 기록에는 Google의 서비스별 보관 기준이 적용됩니다. <a className={linkStyle} href="https://policies.google.com/technologies/partner-sites?hl=ko">정보 이용 안내</a> · <a className={linkStyle} href="https://support.google.com/policies/troubleshooter/7575787?hl=ko">문의</a></li>
            </ul>
            <p className="mt-3">상담 계약의 체결·이행에 필요한 국외 처리위탁·보관에는 개인정보 보호법 제28조의8 제1항 제3호 가목이 적용될 수 있습니다. 광고 목적의 이전은 이 범위에 포함되지 않으며, 별도 동의 등 법에서 정한 근거가 필요합니다. 법인은 동의나 법령상 근거가 있는 범위에서 개인정보를 제3자에게 제공합니다.</p>
            <p>신청 정보의 국외 처리를 원하지 않으시면 양식을 제출하지 않고 전화로 연락해 주세요. 이 경우 온라인 접수는 이용할 수 없습니다. 접속 정보의 전송을 줄이는 방법은 제6항에서 안내합니다.</p>
          </section>

          <section>
            <h2>5. 보유 기간과 파기</h2>
            <p><strong>상담 신청 정보</strong>는 상담 문의 처리가 끝나면 지체 없이 파기합니다. 법령상 보존 의무가 있으면 해당 항목만 분리해 법정 기간 동안 보관합니다. 사건을 위임하시는 경우의 사건 기록은 별도의 위임 관계에 따라 관리합니다.</p>
            <p><strong>Google 애널리틱스</strong>의 이벤트 데이터와 사용자 데이터 보관 설정은 각각 14개월입니다. 새 활동이 발생하면 해당 사용자의 보관 기간이 다시 시작됩니다. 개인별 기록과 구분되는 집계 보고서는 더 오래 남을 수 있습니다.</p>
            <p>보유 기간이 끝나거나 처리 목적을 달성하면 파기 대상을 확인해 전자파일은 복구할 수 없도록 삭제하고 종이 문서는 분쇄하거나 소각합니다. 전송 구간 암호화와 접근 권한 관리 등으로 정보를 보호합니다.</p>
          </section>

          <section>
            <h2>6. 쿠키와 맞춤형 광고 관리</h2>
            <p>쿠키는 브라우저에 저장되는 작은 정보입니다. Google과 네이버는 방문 구분, 광고 유입과 접수의 연결 및 광고 효과 분석 등에 쿠키나 유사한 식별자를 사용할 수 있습니다. 예를 들어 Google의 방문 식별 쿠키인 _ga의 기본 유효기간은 2년입니다.</p>
            <p>브라우저의 개인정보 보호 설정에서 쿠키를 차단하거나 삭제할 수 있습니다. 일부 기능과 방문·전환 측정이 제한될 수 있습니다. 맞춤형 광고를 꺼도 방문 통계나 일반 광고 측정이 계속될 수 있습니다. 이미 전송된 정보의 삭제는 아래 연락처로 요청할 수 있습니다.</p>
            <p><a className={linkStyle} href="https://tools.google.com/dlpage/gaoptout?hl=ko">Google 애널리틱스 차단 도구</a> · <a className={linkStyle} href="https://myadcenter.google.com/">Google 내 광고 센터</a> · <a className={linkStyle} href="https://gam.naver.com/optout/main">네이버 맞춤형 광고 차단</a></p>
            <p><a className={linkStyle} href="https://policies.google.com/technologies/cookies?hl=ko">Google 쿠키별 유효기간</a> · <a className={linkStyle} href="https://policies.google.com/technologies/retention?hl=ko">Google 보관 기준</a> · <a className={linkStyle} href="https://privacy.naver.com/">네이버 프라이버시 센터</a></p>
          </section>

          <section>
            <h2>7. 권리 행사와 문의</h2>
            <p>본인이나 법정대리인 또는 위임받은 대리인은 아래 연락처로 열람, 정정·삭제, 처리정지, 동의 철회 및 고충 처리를 요청할 수 있습니다. 본인 또는 대리 권한을 확인한 뒤 법령에 따라 처리하고 결과를 알려 드립니다. 문의 시 불필요한 사건 자료나 신분증 사본을 먼저 보내지 마세요.</p>
            <address className="mt-3 not-italic">
              법무법인 명 경영지원팀 · 개인정보 보호 담당 부서<br />
              <a className={linkStyle} href="tel:0316586100">031-658-6100</a> · <a className={linkStyle} href="mailto:sllaw@sllaw.co.kr">sllaw@sllaw.co.kr</a>
            </address>
            <p className="mt-5 text-sm text-gray-600">이 방침을 변경하면 변경 사항과 시행일을 이 페이지에 공개합니다. 이번 개정에서는 개별 페이지의 이용 시간과 상담 신청 경로 측정 방식을 반영했습니다. 연락처 자동 수집과 개인 맞춤 광고는 계속 사용하지 않습니다.</p>
          </section>
        </div>
      </article>
    </>
  );
}
