import localFont from 'next/font/local';

// Google Fonts의 Noto Serif KR 700에서 홈 제목 두 개에 쓰는 글자만 추출한 파일.
// 제목 수정 시 Google Fonts CSS2의 text= 값으로 다시 생성한다. 누락 글자는 기존 글꼴로 표시한다.
export const homeHeading = localFont({
  src: './noto-serif-kr-home-700.woff2',
  display: 'swap',
  weight: '700',
  adjustFontFallback: false,
  fallback: ['"Noto Serif KR"', 'serif'],
});
