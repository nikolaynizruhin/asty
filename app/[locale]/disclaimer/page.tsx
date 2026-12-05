import Content from "@/components/content"
import { getAlternates } from "@/lib/utils"
import { Metadata } from "next"
import { useTranslations } from "next-intl"
import { getTranslations } from "next-intl/server"

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await props.params
  const t = await getTranslations({ locale, namespace: "Disclaimer" })

  return {
    title: t("title"),
    description: t("description"),
    alternates: getAlternates(locale, "/disclaimer"),
  }
}

export default function Disclaimer() {
  const t = useTranslations("Disclaimer")
  const tags = {
    strong: (chunks: React.ReactNode) => <strong>{chunks}</strong>,
  }

  return (
    <Content title={t("title")}>
      <p>{t.rich("p1", tags)}</p>
      <p>{t("p2")}</p>
      <p>{t("p3")}</p>
      <p>{t("p4")}</p>
      <p>{t("p5")}</p>
    </Content>
  )
}
