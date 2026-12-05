import { useTranslations } from "next-intl"
import Container from "@/components/container"
import Heading from "@/components/heading"
import Image from "next/image"
import MediaObject from "./media-object"
import { addMetadata } from "@/lib/utils"

const services = [
  { key: "construction", icon: "house" },
  { key: "design", icon: "file-earmark-easel" },
  { key: "supervision", icon: "vector-pen" },
  { key: "renovation", icon: "calculator" },
]

export default function Services() {
  const t = useTranslations("Services")

  return (
    <div className="bg-[#1a1a1a]">
      <div className="relative isolate overflow-hidden">
        <Image
          src="/images/services.jpg"
          alt={addMetadata(t("alt"))}
          width="1440"
          height="768"
          sizes="100vw"
          className="absolute inset-0 -z-10 h-full w-full object-cover brightness-25"
        />
        <Container className="py-14 md:py-28 xl:py-48">
          <div className="xl:w-1/2">
            <Heading>{t("heading")}</Heading>
            <p className="mt-7 text-base font-light text-white md:mt-10 xl:mt-6">
              {t("intro")}
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-2xl md:mt-20 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-20 gap-y-6 md:grid-cols-2 md:gap-y-16 lg:max-w-none xl:gap-x-32 xl:gap-y-32">
              {services.map((service) => (
                <MediaObject
                  key={service.key}
                  media={{
                    name: t(`items.${service.key}.name`),
                    description: t(`items.${service.key}.description`),
                    icon: service.icon,
                  }}
                />
              ))}
            </dl>
          </div>
        </Container>
      </div>
    </div>
  )
}
