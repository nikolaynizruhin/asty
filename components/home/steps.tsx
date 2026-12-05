import { useTranslations } from "next-intl"
import Container from "@/components/container"
import Heading from "@/components/heading"
import MediaObject from "./media-object"

const steps = [
  { id: 1, icon: "people" },
  { id: 2, icon: "pen" },
  { id: 3, icon: "file-earmark-easel" },
  { id: 4, icon: "journal-check" },
  { id: 5, icon: "tools" },
  { id: 6, icon: "house-check" },
]

export default function Steps() {
  const t = useTranslations("Steps")

  return (
    <div className="py-14 md:py-28 xl:py-48">
      <Container>
        <div className="xl:pl-[50%]">
          <Heading isDark>{t("heading")}</Heading>
          <p className="mt-7 text-base font-light text-[#666] md:mt-10 xl:mt-6">
            {t("intro")}
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-2xl md:mt-20 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-20 gap-y-6 md:grid-cols-2 md:gap-y-16 lg:max-w-none xl:grid-cols-3 xl:gap-x-32 xl:gap-y-32">
            {steps.map((step) => (
              <MediaObject
                key={step.id}
                media={{
                  ...step,
                  name: t(`items.${step.id}.name`),
                  description: t(`items.${step.id}.description`),
                }}
                isDark
              />
            ))}
          </dl>
        </div>
      </Container>
    </div>
  )
}
