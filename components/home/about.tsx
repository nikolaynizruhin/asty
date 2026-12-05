import { useTranslations } from "next-intl"
import Columns from "./columns"

export default function About() {
  const t = useTranslations("About")

  return (
    <Columns id="about" title={t("title")} heading={t("heading")}>
      <p>{t("p1")}</p>
      <p>{t("p2")}</p>
    </Columns>
  )
}
