"use client"

import { useEffect } from "react"
import Image, { type StaticImageData } from "next/image"

import { navBarHeight } from "@/lib/const"
import {
  resetHeaderBackground,
  SITE_HEADER,
  updateHeaderBackground,
} from "@/lib/utils"

import bg1Light from "@/public/login/light/background-1.svg"
import bg1FilterLight from "@/public/login/light/background-1-filter.svg"
import bg2Light from "@/public/login/light/background-2.svg"
import bg2ShadowLight from "@/public/login/light/background-2-shadow.svg"
import bg2CloudLight from "@/public/login/light/background-2-cloud.svg"
import bg3Light from "@/public/login/light/background-3.svg"
import bg3ShadowLight from "@/public/login/light/background-3-shadow.svg"
import bg3CloudLight from "@/public/login/light/background-3-cloud.svg"
import bg4Light from "@/public/login/light/background-4.svg"
import bg5Light from "@/public/login/light/background-5.svg"
import bg1Dark from "@/public/login/dark/background-1.svg"
import bg1FilterDark from "@/public/login/dark/background-1-filter.svg"
import bg2Dark from "@/public/login/dark/background-2.svg"
import bg2ShadowDark from "@/public/login/dark/background-2-shadow.svg"
import bg2CloudDark from "@/public/login/dark/background-2-cloud.svg"
import bg3Dark from "@/public/login/dark/background-3.svg"
import bg3ShadowDark from "@/public/login/dark/background-3-shadow.svg"
import bg3CloudDark from "@/public/login/dark/background-3-cloud.svg"
import bg4Dark from "@/public/login/dark/background-4.svg"
import bg5Dark from "@/public/login/dark/background-5.svg"

/**
 * 로그인 화면 풍경 배경 (1920×954 일러스트 10겹, 라이트·다크 한 쌍씩)
 *
 * 사용법: 부모에 relative, 본문에 relative 를 주고 이 컴포넌트를 본문 앞에 둔다.
 * 부수 효과: 마운트된 동안 사이트 헤더가 투명해진다 (스크롤 200px 이하일 때).
 */

interface Layer {
  light: StaticImageData
  dark: StaticImageData
  /** object-position — 화면이 좁아져 잘릴 때 남길 쪽 */
  position: string
}

// 배열 순서 = 쌓이는 순서 (아래 → 위)
const layers: Layer[] = [
  { light: bg1Light, dark: bg1Dark, position: "object-bottom" },
  { light: bg2ShadowLight, dark: bg2ShadowDark, position: "object-[67%_100%]" },
  { light: bg3ShadowLight, dark: bg3ShadowDark, position: "object-[33%_100%]" },
  { light: bg1FilterLight, dark: bg1FilterDark, position: "object-bottom" },
  { light: bg2Light, dark: bg2Dark, position: "object-[67%_100%]" },
  { light: bg2CloudLight, dark: bg2CloudDark, position: "object-bottom-right" },
  { light: bg3Light, dark: bg3Dark, position: "object-[33%_100%]" },
  { light: bg3CloudLight, dark: bg3CloudDark, position: "object-bottom-left" },
  { light: bg5Light, dark: bg5Dark, position: "object-[55%_100%]" },
  { light: bg4Light, dark: bg4Dark, position: "object-[43%_100%]" },
]

const LoginBackground = () => {
  // 헤더 투명 처리. 들어올 때·스크롤할 때 맞추고, 떠날 때 원래대로 돌린다.
  // 마운트 때 한 번만 맞추면 안 되는 이유 — NavBar 가 이 처리를 덮어쓰기 때문:
  //  · Suspense 안이라 늦게 hydrate 되며, 빈 껍데기 <header> 를 진짜로 갈아 끼운다
  //  · 스크롤 숨김/표시 때마다 className 을 다시 써서 bg-background 로 돌린다
  // 그래서 헤더가 붙거나 class 가 바뀔 때마다 다시 맞춘다.
  // 빈 껍데기(자식 없음)는 건드리지 않는다 — hydration 불일치 경고가 난다.
  useEffect(() => {
    const sync = () => {
      if (document.querySelector(SITE_HEADER)?.childElementCount) {
        updateHeaderBackground()
      }
    }

    const observer = new MutationObserver((mutations) => {
      const headerChanged = mutations.some(
        (mutation) =>
          mutation.target.nodeName === "HEADER" ||
          Array.from(mutation.addedNodes).some(
            (node) => node.nodeName === "HEADER",
          ),
      )
      if (headerChanged) sync()
    })

    sync()
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    })
    window.addEventListener("scroll", sync)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", sync)
      resetHeaderBackground()
    }
  }, [])

  // 투명 헤더 뒤까지 보이도록 헤더 높이만큼 위로 늘린다 (헤더는 z-1 이라 항상 위)
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 overflow-hidden"
      style={{ top: -navBarHeight }}
    >
      {layers.map(({ light, dark, position }) => (
        <div key={light.src} className="contents">
          <Image
            src={light}
            alt=""
            fill
            priority
            className={`object-cover ${position} dark:hidden`}
          />
          <Image
            src={dark}
            alt=""
            fill
            className={`hidden object-cover ${position} dark:block`}
          />
        </div>
      ))}
    </div>
  )
}

export default LoginBackground
