import { useTranslations } from "next-intl"
import CareerButton from "./career-button"
import Columns from "./columns"

export default function Career() {
  const t = useTranslations("Career")

  return (
    <Columns
      id="career"
      title={t("title")}
      heading={t("heading")}
      button={
        <div className="mt-12 flex md:mt-14">
          <CareerButton />
        </div>
      }
    >
      <p>{t("p1")}</p>
      <p>{t("p2")}</p>
    </Columns>
  )
}
