"use client"

import { useLocale, useTranslations } from "next-intl"
import { usePathname, useRouter } from "@/lib/i18n/navigation"
import { routing } from "@/lib/i18n/routing"

export default function LanguageSelector({
  isDark = false,
  className = "text-sm font-bold",
}: {
  isDark?: boolean
  className?: string
}) {
  const t = useTranslations("Header")
  const current = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  const color = isDark ? "text-[#333]" : "text-white"

  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      role="group"
      aria-label={t("language")}
    >
      {routing.locales.map((locale, index) => (
        <span key={locale} className="flex items-center gap-2">
          {index > 0 && <span className={`${color} opacity-50`}>/</span>}
          <button
            type="button"
            lang={locale}
            aria-current={locale === current ? "true" : undefined}
            disabled={locale === current}
            onClick={() => router.replace(pathname, { locale })}
            className={`${color} uppercase ${locale === current ? "" : "cursor-pointer opacity-60 hover:opacity-100"}`}
          >
            {locale}
          </button>
        </span>
      ))}
    </div>
  )
}
