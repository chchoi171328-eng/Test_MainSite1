'use client';

import { useId, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, X } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export function FeeBookingLink() {
  return (
    <Link
      href="/consultation"
      onClick={() => trackEvent('booking_click')}
      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-[#192536] px-5 text-sm font-bold text-white hover:bg-[#32475d]"
    >
      상담 신청하기 <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function FeeDetails({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={() => dialog.current?.showModal()}
        className="flex min-h-12 w-full items-center justify-between gap-2 border-b border-slate-300 py-2 text-left text-sm font-semibold text-slate-700 hover:text-[#79542d] md:border-t"
      >
        {title}
        <ChevronRight size={16} aria-hidden="true" className="shrink-0" />
      </button>
      <dialog
        id={id}
        ref={dialog}
        aria-labelledby={id + '-title'}
        className="fee-dialog fixed inset-x-0 bottom-0 top-auto m-0 max-h-[90dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl bg-white p-0 text-left text-[15px] leading-relaxed text-slate-700 shadow-2xl backdrop:bg-[#101a27]/65 md:inset-0 md:m-auto md:max-w-lg md:rounded-lg"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="sticky top-0 flex items-center justify-between gap-2 border-b border-slate-200 bg-white py-3 pl-5 pr-2">
          <h2 id={id + '-title'} className="font-sans text-lg font-bold text-slate-900">{title}</h2>
          <button
            type="button"
            aria-label="닫기"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-slate-100"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-3 p-5 pb-[calc(24px+env(safe-area-inset-bottom))] [&_h3]:font-sans [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-slate-900">
          {children}
        </div>
      </dialog>
    </>
  );
}
