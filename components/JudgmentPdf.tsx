'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy, PDFDocumentLoadingTask, RenderTask } from 'pdfjs-dist';

// 일부 내장 브라우저는 PDF iframe을 빈 화면으로 표시한다.
// 카드가 열린 동안에만 같은 사이트의 PDF와 뷰어를 불러오고 한 쪽씩 그린다.
export function JudgmentPdf({ url }: { url: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy>();
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let closed = false;
    let task: PDFDocumentLoadingTask | undefined;
    async function load() {
      const pdf = await import('pdfjs-dist/legacy/build/pdf.mjs');
      if (closed) return;
      pdf.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs?v=' + pdf.version;
      task = pdf.getDocument({ url });
      const result = await task.promise;
      if (!closed) setDoc(result);
    }
    load().catch(() => { if (!closed) setStatus('error'); });
    return () => {
      closed = true;
      void task?.destroy();
    };
  }, [url]);

  useEffect(() => {
    if (!doc) return;
    let cancelled = false;
    let drawing: RenderTask | undefined;
    async function show() {
      const sheet = await doc.getPage(page);
      const target = canvas.current;
      if (cancelled || !target) return;
      const size = sheet.getViewport({ scale: 1 });
      const viewport = sheet.getViewport({ scale: 1800 / Math.max(size.width, size.height) });
      target.width = Math.ceil(viewport.width);
      target.height = Math.ceil(viewport.height);
      drawing = sheet.render({ canvas: target, viewport });
      await drawing.promise;
      if (!cancelled) {
        sheet.cleanup();
        pane.current?.scrollTo(0, 0);
        setStatus('ready');
      }
    }
    show().catch(() => { if (!cancelled) setStatus('error'); });
    return () => {
      cancelled = true;
      drawing?.cancel();
    };
  }, [doc, page]);

  function changePage(delta: number) {
    setStatus('loading');
    setPage(page + delta);
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-sm" onClick={e => e.stopPropagation()}>
      {doc && <div className="flex items-center justify-center gap-4 border-b text-sm py-2 text-brand-dark">
        {doc.numPages > 1 && <button disabled={page === 1} className="p-1 disabled:opacity-40" onClick={() => changePage(-1)}>이전</button>}
        <span aria-live="polite">{page} / {doc.numPages}</span>
        {doc.numPages > 1 && <button disabled={page === doc.numPages} className="p-1 disabled:opacity-40" onClick={() => changePage(1)}>다음</button>}
        <button className="p-1" onClick={() => setZoom(!zoom)}>{zoom ? '폭 맞춤' : '확대'}</button>
      </div>}
      <div ref={pane} className="flex-1 min-h-0 overflow-auto overscroll-contain">
        {status !== 'ready' && <p role="status" className="text-center text-sm p-6">
          {status === 'loading' ? '문서를 불러오고 있습니다.' : '미리보기를 표시할 수 없습니다. 위의 ‘새 탭에서 열기’를 이용해 주세요.'}
        </p>}
        <canvas ref={canvas} aria-label={'처분 문서 ' + page + '쪽'} role="img"
          className={status === 'ready' ? 'block mx-auto h-auto' : 'hidden'}
          style={{ width: zoom ? '1400px' : '100%', maxWidth: zoom ? 'none' : '960px' }} />
      </div>
    </div>
  );
}
