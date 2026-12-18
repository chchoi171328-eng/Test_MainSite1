'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

// Both sizes are flattened, redacted public copies. Never link to the source PDFs.
const records = [
  { file: 'pyeongtaek-foreigner-center-2026', year: '2026', label: '외국인 상담센터', title: '평택시국제교류재단 외국인 상담센터 자문위원 위촉장' },
  { file: 'pyeongtaek-legal-consultations-2024', year: '2024', label: '평택경찰서', title: '수사민원상담센터 법률상담 변호사 위촉장' },
  { file: 'village-lawyer-2026', year: '2026', label: '제8기 마을변호사', title: '제8기 마을변호사 위촉장' },
  { file: 'kba-criminal-law', year: '2018', label: '형사법', title: '대한변호사협회 형사법 전문분야 등록증서' },
  { file: 'kba-civil-law', year: '2018', label: '민사법', title: '대한변호사협회 민사법 전문분야 등록증서' },
];

export default function CredentialGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const current = index === null ? null : records[index];

  function change(step: number) {
    setZoom(false);
    setIndex(i => ((i ?? 0) + step + records.length) % records.length);
  }

  const control = 'flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-current';

  return (
    <div className="mt-8">
      <h3 className="mb-1 font-sans text-base font-semibold text-brand-dark">위촉장 및 전문분야 등록증서</h3>
      <p className="mb-5 text-sm leading-relaxed text-gray-600">
        개인정보와 직인 등을 가린 사본입니다. 문서를 선택하면 확대해 볼 수 있습니다.
      </p>
      <ul className="grid grid-cols-6 gap-x-3 gap-y-6 sm:grid-cols-5 sm:gap-x-5">
        {records.map((record, i) => (
          <li key={record.file} className={i === 3 ? 'col-span-2 col-start-2 sm:col-span-1 sm:col-start-auto' : 'col-span-2 sm:col-span-1'}>
            <a
              className="group mx-auto block max-w-[9rem] text-center text-gray-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-offset-4"
              href={'/credentials/' + record.file + '.jpg'}
              aria-label={record.label + ' · ' + record.title + ' (' + record.year + ')'}
              aria-haspopup="dialog"
              onClick={event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
                event.preventDefault();
                setIndex(i);
                setZoom(false);
                dialog.current.showModal();
              }}
            >
              <Image
                src={'/credentials/' + record.file + '-sm.jpg'}
                alt={record.title}
                width={288}
                height={408}
                unoptimized
                className="mx-auto h-auto w-full max-w-[7rem] border border-gray-200 transition-colors group-hover:border-gray-500"
              />
              <span className="mt-2 block text-[13px] leading-snug break-keep">{record.label}</span>
              <span className="text-xs tabular-nums text-gray-500">{record.year}</span>
            </a>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="credential-dialog fixed inset-0 m-auto w-[94vw] max-w-2xl border-0 bg-white p-0 text-gray-800 backdrop:bg-black/70"
        aria-labelledby="credential-name"
        onClose={() => setIndex(null)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={event => {
          if (zoom) return;
          if (event.key === 'ArrowLeft') change(-1);
          if (event.key === 'ArrowRight') change(1);
        }}
      >
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex items-center gap-2 px-3 py-1">
            <p id="credential-name" className="flex-1 text-sm font-medium leading-snug" aria-live="polite">
              {current && current.title + ' (' + current.year + ')'}
            </p>
            <button type="button" className={control} aria-label="닫기" onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          {current && (
            <div
              key={current.file + String(zoom)}
              className="min-h-0 overflow-auto overscroll-contain bg-gray-100"
              tabIndex={zoom ? 0 : -1}
            >
              <Image
                src={'/credentials/' + current.file + '.jpg'}
                alt={current.title}
                width={1240}
                height={1754}
                unoptimized
                loading="eager"
                className={zoom ? 'h-auto w-[1240px] max-w-none' : 'mx-auto h-auto max-h-[72dvh] w-auto max-w-full object-contain'}
              />
            </div>
          )}
          <div className="flex shrink-0 items-center justify-between px-3 py-1">
            <button type="button" className={control} aria-label="이전 문서" onClick={() => change(-1)}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <span className="text-sm tabular-nums text-gray-600">{(index ?? 0) + 1} / {records.length}</span>
            <button type="button" className="flex min-h-11 cursor-pointer items-center gap-2 px-3 text-sm hover:underline" onClick={() => setZoom(!zoom)}>
              {zoom ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}
              {zoom ? '전체 보기' : '확대'}
            </button>
            <button type="button" className={control} aria-label="다음 문서" onClick={() => change(1)}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
