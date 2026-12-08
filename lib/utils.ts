import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * 조건부 클래스명을 합치고 Tailwind 클래스 충돌을 뒤쪽 값 우선으로 정리한다.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * 사이트 상단 헤더(NavBar) 선택자.
 * 본문(신청서·마이페이지)에도 구획용 <header> 가 있어 상단 헤더만 집도록 좁혔다.
 */
export const SITE_HEADER = "body > main > header"

/**
 * 헤더 투명 처리 — 운영(kibo.or.kr/carbon) 공용 함수와 같은 동작.
 * 스크롤 200px 이하면 투명(bg-none), 넘으면 기본 배경(bg-background).
 * nav-bar.tsx 를 고치지 않고 class 를 직접 바꾼다. 사용처: login-background.tsx
 * (원본은 모든 <header> 를 바꾸지만 여기서는 SITE_HEADER 만 바꾼다)
 */
export const updateHeaderBackground = () => {
  const transparent = window.scrollY <= 200

  document.querySelectorAll(SITE_HEADER).forEach((header) => {
    header.classList.toggle("bg-background", !transparent)
    header.classList.toggle("bg-none", transparent)
  })
}

/** 헤더 배경 원복 — 투명 처리 화면을 떠날 때(언마운트) 호출 */
export const resetHeaderBackground = () => {
  document.querySelectorAll(SITE_HEADER).forEach((header) => {
    header.classList.add("bg-background")
    header.classList.remove("bg-none")
  })
}
