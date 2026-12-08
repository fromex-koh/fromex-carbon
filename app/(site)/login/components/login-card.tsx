"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Eye, EyeOff } from "lucide-react"

import logoKiboWhite from "@/public/logo-kibo-white.svg"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import AgencySignupGuideDialog from "@/app/(site)/login/components/agency-signup-guide-dialog"
import FindAccountDialog from "@/app/(site)/login/components/find-account-dialog"
import { cn } from "@/lib/utils"

/** 기업회원 = 기보 ONE 플랫폼 통합 로그인, 기관회원 = 아이디·비밀번호 로그인 */
type MemberType = "company" | "agency"

const TABS = [
  { key: "company" as const, title: "기업회원" },
  { key: "agency" as const, title: "기관회원" },
]

/** 제목 아래 안내 문구 (탭에 따라 바뀜) */
const DESCRIPTIONS = {
  company: "기업회원은 기보 ONE 플랫폼 계정으로 로그인하면 돼요",
  agency: "기관회원 아이디와 비밀번호를 입력해 주세요",
} as const

type FieldErrors = { id?: string; password?: string }

// 아이디·비밀번호 필수. 첫 제출 뒤로는 입력할 때마다 다시 검사한다 (revalidate).
const validate = (id: string, password: string): FieldErrors => ({
  id: id.trim() ? undefined : "아이디를 입력해 주세요.",
  password: password.trim() ? undefined : "비밀번호를 입력해 주세요.",
})

const LoginCard = () => {
  const [tab, setTab] = useState<MemberType>("company")
  const [id, setId] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const revalidate = (next: { id?: string; password?: string }) => {
    if (!submitted) return
    setErrors(validate(next.id ?? id, next.password ?? password))
  }

  // 제목은 탭 상태를 따라 바뀌어 여기서 그린다. 제목↔카드 간격은 부모(page.tsx) gap.
  return (
    <>
      <div className="flex flex-col gap-1.5 text-center">
        <h2 className="text-ink-strong text-[28px] font-bold break-keep">
          로그인
        </h2>
        <p className="text-ink-body text-sm break-keep">{DESCRIPTIONS[tab]}</p>
      </div>

      {/* 카드 — 치수 기준: K-TOP 개선안 (카드 폭 404 · 탭 48 · 버튼 54px)
          루트 글자 크기 17px 라 간격 단위 1 = 4.25px (예: h-12.75 = 54px) */}
      <div className="bg-surface-field flex flex-col gap-7.5 rounded-2xl px-4.5 py-7.5 shadow-lg sm:px-6.5 dark:shadow-none">
        {/* 회원 유형 세그먼트 — 선택 면색은 버튼이 아니라 아래 표시자(span) 한 장이 맡는다 */}
        <div
          role="tablist"
          aria-label="회원 유형"
          className="bg-surface-disabled dark:bg-surface-card grid h-11.25 grid-cols-2 rounded-full p-1"
        >
          {/* 선택 표시자 — 1번 칸에 겹쳐 두고 기관회원 선택 시 한 칸(translate-x-full) 이동.
              다크 면색(#333)과 맞는 토큰이 surface-outline-hover 뿐이라 이름과 용도가 다르다. */}
          <span
            aria-hidden="true"
            className={cn(
              "bg-surface-card dark:bg-surface-outline-hover pointer-events-none col-start-1 row-start-1 rounded-full shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              tab === "agency" && "translate-x-full",
            )}
          />
          {TABS.map((item, index) => {
            const active = item.key === tab

            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`login-panel-${item.key}`}
                id={`login-tab-${item.key}`}
                onClick={() => setTab(item.key)}
                className={cn(
                  "relative row-start-1 cursor-pointer rounded-full px-2 text-center text-sm transition-colors",
                  index === 0 ? "col-start-1" : "col-start-2",
                  active
                    ? "text-ink-strong font-bold"
                    : "text-ink-muted font-semibold",
                )}
              >
                {item.title}
              </button>
            )
          })}
        </div>

        {/* 탭 패널 — key={tab} 으로 탭마다 새로 붙여 등장 연출(0.3s 페이드 + 4px 상승)을
            매번 재생한다. 동작 줄이기 설정 사용자는 제외(motion-safe). */}
        <div
          key={tab}
          role="tabpanel"
          id={`login-panel-${tab}`}
          aria-labelledby={`login-tab-${tab}`}
          className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 flex flex-col gap-6 motion-safe:duration-300"
        >
          {tab === "company" ? (
            <div className="flex flex-col gap-3">
              {/* 기보 ONE 로그인 — 외부 사이트로 나가는 버튼 (↗)
                  TODO: 클릭 시 기보 ONE 로그인으로 이동 (nav-bar.tsx 의 login() 과 같은 URL)
                  폭이 모자라면 로고만 비율대로 작아진다: 로고 span 만 min-w-0, 글자는 shrink-0.
                  약 290px 이하에서는 로고가 0 이 되어 글자만 남는다. */}
              <Button
                type="button"
                size="lg"
                className="bg-brand-primary hover:bg-brand-primary-hover text-ink-on-brand h-12.75 w-full gap-2 rounded-lg px-5 text-sm font-bold"
              >
                <span className="flex min-w-0">
                  <Image
                    src={logoKiboWhite}
                    alt="기술보증기금"
                    className="h-4.25 w-auto"
                  />
                </span>
                <span className="shrink-0">ONE 플랫폼으로 로그인</span>
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </Button>

              <p className="text-ink-muted text-center text-sm break-keep">
                ONE 플랫폼 로그인 화면으로 이동해요
              </p>
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                const next = validate(id, password)
                setSubmitted(true)
                setErrors(next)
                if (next.id || next.password) return
                // TODO: 기관회원 로그인 API 연동 (검증 통과 후 이 자리에서 요청)
              }}
              noValidate
              className="flex flex-col gap-4 md:gap-6"
            >
              <div className="flex flex-col gap-2 md:gap-6">
                <div className="flex flex-col gap-2.5">
                  <Label
                    htmlFor="login-id"
                    className="text-ink-strong text-base font-bold"
                  >
                    아이디
                  </Label>
                  <Input
                    id="login-id"
                    name="login-id"
                    autoComplete="username"
                    placeholder="아이디를 입력해 주세요"
                    value={id}
                    isValid={!errors.id}
                    aria-describedby="login-id-message"
                    onChange={(event) => {
                      setId(event.target.value)
                      revalidate({ id: event.target.value })
                    }}
                    className={cn(
                      "border-line-field bg-surface-field text-ink-strong placeholder:text-ink-placeholder h-12.25 rounded-md text-base font-medium placeholder:font-medium",
                      errors.id &&
                        "hover:ring-destructive focus-visible:ring-destructive",
                    )}
                  />
                  {errors.id && (
                    <p
                      id="login-id-message"
                      role="alert"
                      className="text-ink-error text-xs font-medium"
                    >
                      {errors.id}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2.5">
                  <Label
                    htmlFor="login-password"
                    className="text-ink-strong text-base font-bold"
                  >
                    비밀번호
                  </Label>
                  {/* 눈 버튼이 글자 위에 겹치지 않게 입력 칸 오른쪽을 비워 둔다 */}
                  <div className="relative">
                    <Input
                      id="login-password"
                      name="login-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="비밀번호를 입력해 주세요"
                      value={password}
                      isValid={!errors.password}
                      aria-describedby="login-password-message"
                      onChange={(event) => {
                        setPassword(event.target.value)
                        revalidate({ password: event.target.value })
                      }}
                      className={cn(
                        "border-line-field bg-surface-field text-ink-strong placeholder:text-ink-placeholder h-12.25 rounded-md pr-11 text-base font-medium placeholder:font-medium",
                        errors.password &&
                          "hover:ring-destructive focus-visible:ring-destructive",
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "비밀번호 숨기기" : "비밀번호 표시"
                      }
                      aria-pressed={showPassword}
                      className="text-ink-muted hover:text-ink-strong absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff aria-hidden="true" className="size-5" />
                      ) : (
                        <Eye aria-hidden="true" className="size-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      id="login-password-message"
                      role="alert"
                      className="text-ink-error text-xs font-medium"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* TODO: 아이디 저장 — 체크 상태 보관·복원 미연동 */}
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="remember-id"
                    name="remember-id"
                    className="border-line-muted bg-surface-check size-5"
                  />
                  <Label
                    htmlFor="remember-id"
                    className="text-ink-bullet text-sm font-medium"
                  >
                    아이디 저장
                  </Label>
                </div>

                {/* 찾기 절차가 따로 없어 담당자 연락처 안내 팝업만 연다 */}
                <FindAccountDialog>
                  <Button
                    type="button"
                    variant="underLine"
                    className="text-ink-bullet h-auto p-0 text-sm font-medium"
                  >
                    아이디 · 비밀번호 찾기
                  </Button>
                </FindAccountDialog>
              </div>

              <Button
                type="submit"
                size="lg"
                className="bg-brand-primary hover:bg-brand-primary-hover text-ink-on-brand h-12.75 w-full rounded-lg px-5 text-sm font-bold"
              >
                기관회원 로그인
              </Button>
            </form>
          )}
        </div>

        {/* 회원가입 안내 — 기관회원만 노출 (기업회원은 기보 ONE 에서 가입).
            기관회원은 직접 가입이 안 돼 [회원가입] 이 안내 팝업을 연다. */}
        {tab === "agency" && (
          <div className="border-line-card flex flex-col items-center justify-center gap-2 border-t pt-5 sm:flex-row sm:gap-4">
            <span className="text-ink-bullet text-sm font-medium break-keep">
              아직 회원이 아니신가요?
            </span>
            <span
              aria-hidden="true"
              className="bg-line-field hidden h-4 w-px sm:block"
            />
            <AgencySignupGuideDialog>
              <Button
                type="button"
                variant="underLine"
                className="text-ink-body h-auto p-0 text-sm font-bold underline underline-offset-4"
              >
                회원가입
              </Button>
            </AgencySignupGuideDialog>
          </div>
        )}
      </div>
    </>
  )
}

export default LoginCard
