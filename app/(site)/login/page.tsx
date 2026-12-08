import type { Metadata } from "next"

import LoginCard from "@/app/(site)/login/components/login-card"
import LoginBackground from "@/app/(site)/login/components/login-background"

export const metadata: Metadata = {
  title: "로그인",
}

// 서브비주얼 배너가 없는 화면이라 (content) 그룹이 아닌 (site) 바로 아래에 둔다.
const LoginPage = () => {
  return (
    // flex-1: 남은 높이를 채워 배경이 끊기지 않게 함
    // data-hide-footer: 이 화면에서 푸터 숨김 (규칙은 app/layout.tsx)
    <div
      data-hide-footer
      className="bg-surface-page relative flex w-full flex-1 justify-center px-4 pt-7.5 pb-24 md:pb-42"
    >
      <LoginBackground />
      {/* 제목·안내 문구는 탭을 따라 바뀌어 LoginCard 안에서 그린다 */}
      <div className="relative flex w-full max-w-95 flex-col gap-5.5">
        <LoginCard />
      </div>
    </div>
  )
}

export default LoginPage
