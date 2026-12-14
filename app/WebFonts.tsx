'use client';

import { useEffect, useState } from 'react';

// 한글 굵기별로 같은 유니코드 범위를 반복해서 받지 않도록 가변 글꼴을 사용한다.
const css = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400&family=Noto+Sans+KR:wght@300..700&family=Noto+Serif+KR:wght@400..700&display=optional';

export function WebFonts() {
  const [media, setMedia] = useState('print');
  useEffect(() => setMedia('all'), []);

  // 본문을 먼저 표시하고, 외부 스타일시트는 초기 렌더링을 막지 않게 불러온다.
  return (
    <>
      <link rel="stylesheet" media={media} href={css} />
      <noscript><link rel="stylesheet" href={css} /></noscript>
    </>
  );
}
