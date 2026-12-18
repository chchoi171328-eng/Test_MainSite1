'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { CallLink } from './CallLink';

/**
 * 모바일 전용 하단 고정 액션 바 (mobile-actionbar-preview.html 시안) — 구 원형
 * 전화 FAB(FloatingCallButton)를 대체한다. 데스크톱(md 이상)은 헤더의 상담 예약
 * 버튼이 있으므로 렌더하지 않는다.
 * z-40: 모바일 메뉴 오버레이는 z-50 네비 스택 안에 있어 메뉴가 열리면 바를 덮는다.
 */
function ActionBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 flex bg-white shadow-[0_-4px_16px_rgba(20,25,35,0.08)] pb-[env(safe-area-inset-bottom)]">
      <CallLink
        location="action_bar"
        className="flex-1 flex items-center justify-center gap-[7px] h-[54px] bg-white border-t border-[#e7e3db] text-[#1e3a5f] text-[14.5px] font-medium"
      >
        <Phone size={16} />
        031-658-6100
      </CallLink>
      {children}
    </div>
  );
}

const actionClass =
  'flex-1 flex items-center justify-center h-[54px] text-[14.5px] font-semibold tracking-[0.02em]';

function trackBookingClick() {
  trackEvent('booking_click', { location: 'action_bar' });
}

export function MobileActionBar() {
  // 신청 화면은 입력·전송·접수 상태를 아는 Consultation에서 하단 바를 렌더링한다.
  const pathname = usePathname();
  if (pathname === '/consultation') return null;
  const isGuide = /^\/guides\/[^/]+\/[^/]+$/.test(pathname);
  const useApplyLabel = pathname === '/' || pathname === '/fees' || isGuide;
  return (
    <ActionBar>
      <Link
        href="/consultation"
        onClick={trackBookingClick}
        className={`${actionClass} ${useApplyLabel ? 'bg-[#d2b18b] text-[#182331]' : 'bg-brand-gold text-white'}`}
      >
        {useApplyLabel ? '상담 신청' : '상담 예약'}
      </Link>
    </ActionBar>
  );
}

type ConsultationActionProps =
  | { sent: true }
  | { sent: false; submitting: boolean; onWrite: () => void };

export function ConsultationActionBar(props: ConsultationActionProps) {
  return (
    <ActionBar>
      {props.sent === true ? (
        <span className={`${actionClass} bg-gray-100 text-gray-700`}>접수 완료</span>
      ) : (
        <button
          type="button"
          aria-controls="consult-phone"
          disabled={props.submitting}
          className={`${actionClass} bg-brand-gold text-brand-dark`}
          onClick={() => {
            props.onWrite();
            trackBookingClick();
          }}
        >
          {props.submitting ? '전송 중…' : '신청서 작성'}
        </button>
      )}
    </ActionBar>
  );
}
