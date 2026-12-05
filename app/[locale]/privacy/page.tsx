import Content from "@/components/content"
import { getAlternates } from "@/lib/utils"
import { Metadata } from "next"
import { useTranslations } from "next-intl"
import { getTranslations } from "next-intl/server"

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await props.params
  const t = await getTranslations({ locale, namespace: "Privacy" })

  return {
    title: t("title"),
    description: t("description"),
    alternates: getAlternates(locale, "/privacy"),
  }
}

function range(count: number): string[] {
  return Array.from({ length: count }, (_, index) => String(index + 1))
}

export default function Privacy() {
  const t = useTranslations("Privacy")
  const tags = {
    strong: (chunks: React.ReactNode) => <strong>{chunks}</strong>,
  }

  const heading = (key: string) => (
    <p className="mt-3">
      <strong>{t(key)}</strong>
    </p>
  )

  return (
    <Content title={t("title")}>
      <p>{t.rich("intro.p1", tags)}</p>
      <p className="mt-3">{t("intro.p2")}</p>
      <p className="mt-3">{t("intro.p3")}</p>
      <p className="mt-3 text-center">
        <strong>{t("consent.title")}</strong>
      </p>
      <p>{t("consent.text")}</p>

      {heading("definitions.title")}
      {[
        "asty",
        "website",
        "confidentiality",
        "user",
        "provision",
        "processing",
        "personalData",
        "distribution",
        "feedbackForm",
      ].map((key) => (
        <p key={key}>{t.rich(`definitions.${key}`, tags)}</p>
      ))}

      {heading("collection.title")}
      <p>{t("collection.intro")}</p>
      <p>{t.rich("collection.contacts", tags)}</p>
      <p>{t.rich("collection.payment", tags)}</p>
      <p>{t.rich("collection.profile", tags)}</p>
      <p>{t("collection.consent")}</p>

      {heading("principles.title")}
      {heading("principles.subtitle")}
      <p>{t("principles.intro")}</p>
      {range(8).map((key) => (
        <p key={key}>{t(`principles.items.${key}`)}</p>
      ))}

      {heading("conditions.subtitle")}
      <p>{t("conditions.intro")}</p>
      <ul>
        {range(6).map((key) => (
          <li key={key}>- {t(`conditions.items.${key}`)}</li>
        ))}
      </ul>

      {heading("confidentiality.subtitle")}
      <p>{t("confidentiality.p1")}</p>
      <p>{t("confidentiality.p2")}</p>

      {heading("sources.subtitle")}
      <p>{t("sources.p1")}</p>
      <p>{t("sources.p2")}</p>

      {heading("usage.title")}
      <p>{t("usage.p1")}</p>
      <p>{t("usage.intro")}</p>
      {range(6).map((key) => (
        <p key={key}>{t(`usage.items.${key}`)}</p>
      ))}

      {heading("security.title")}
      <p>{t("security.text")}</p>

      {heading("retention.title")}
      <p>{t("retention.p1")}</p>
      <p>{t("retention.p2")}</p>

      {heading("rights.title")}
      <p>{t("rights.intro")}</p>
      <ol className="list-inside list-decimal">
        {range(13).map((key) => (
          <li key={key}>{t(`rights.items.${key}`)}</li>
        ))}
      </ol>

      {heading("cookies.title")}
      <p>{t("cookies.text")}</p>

      {heading("final.title")}
      <p>{t("final.text")}</p>
    </Content>
  )
}
