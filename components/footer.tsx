import { cacheLife } from "next/cache"
import { getTranslations } from "next-intl/server"
import { Link } from "@/lib/i18n/navigation"
import company from "@/config/company"
import SocialIcons from "./social-icons"

async function getCurrentYear(): Promise<number> {
  "use cache"
  cacheLife("max")

  return new Date().getFullYear()
}

export default async function Footer({ isDark = false }: { isDark?: boolean }) {
  const t = await getTranslations("Footer")
  const common = await getTranslations("Common")

  return (
    <footer className={`font-light ${isDark ? "bg-[#1a1a1a]" : "bg-white"}`}>
      <div className="mx-auto max-w-[550px] px-4 pb-11 md:max-w-none md:px-8 lg:pb-9 xl:px-16">
        <Link
          href="/disclaimer"
          className={`text-[10px] tracking-widest ${isDark ? "text-white opacity-[0.32]" : "text-[#888]"} mr-[20px]`}
        >
          {t("disclaimer")}
        </Link>
        <Link
          href="/privacy"
          className={`text-[10px] tracking-widest ${isDark ? "text-white opacity-[0.32]" : "text-[#888]"}`}
        >
          {t("privacy")}
        </Link>
        <div className="text-[#888] md:flex md:items-center md:justify-between">
          <p className="text-[10px] font-light tracking-widest">
            {t("copyright", {
              from: company.founded,
              to: await getCurrentYear(),
              company: common("company"),
            })}
          </p>
          <SocialIcons className="mt-3 flex space-x-6 md:mt-0" />
        </div>
      </div>
    </footer>
  )
}
