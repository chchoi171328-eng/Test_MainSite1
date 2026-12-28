'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export function ConsultationInfo() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls="consultation-info"
        onClick={() => {
          if (!dialog.current || dialog.current.open) return;
          dialog.current.showModal();
          trackEvent('fee_info_open');
        }}
        className="mt-2 inline-flex min-h-11 items-center gap-1 px-3 text-sm text-white underline-offset-4 hover:underline"
      >
        상담료·운영시간
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        id="consultation-info"
        aria-labelledby="consultation-info-title"
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl bg-white p-0 text-left text-[15px] text-[#1d2c3b] shadow-2xl backdrop:bg-[#101a27]/65 md:inset-0 md:m-auto md:max-w-sm md:rounded-md"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="p-6 pb-[calc(28px+env(safe-area-inset-bottom))]">
          <button
            type="button"
            className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100"
            aria-label="닫기"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
          <p className="text-xs tracking-wide text-gray-600">법무법인 명　|　평택</p>
          <h2 id="consultation-info-title" className="mb-5 mt-1 font-sans text-[22px] font-bold">상담료·운영시간</h2>
          <h3 className="border-t border-gray-200 pt-4 font-sans font-semibold">대표변호사 법률상담</h3>
          <dl className="mt-2 grid grid-cols-[1fr_auto] gap-2">
            <dt>60분 기준</dt><dd className="text-right font-semibold">15만 원</dd>
            <dt>30분 이내 종료 시</dt><dd className="text-right font-semibold">10만 원</dd>
          </dl>
          <p className="mt-1.5 text-right text-xs text-gray-600">부가세 포함</p>
          <dl className="mt-4 grid grid-cols-[1fr_auto] gap-2 border-t border-gray-200 pt-4">
            <dt>평일</dt><dd className="text-right font-semibold tabular-nums">09:00–18:00</dd>
            <dt>주말·공휴일</dt><dd className="text-right font-semibold">예약제</dd>
          </dl>
          <Link
            href="/consultation"
            data-booking-position="fee_dialog"
            onClick={() => dialog.current?.close()}
            className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#d2b18b] font-semibold text-[#182331] hover:bg-[#dfc19f]"
          >
            상담 신청하기 <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </dialog>
    </>
  );
}
