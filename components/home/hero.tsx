import { useTranslations } from "next-intl"
import Header from "@/components/header"
import Image from "next/image"
import SocialIcons from "@/components/social-icons"
import { addMetadata } from "@/lib/utils"
import Container from "@/components/container"

export default function Hero() {
  const t = useTranslations("Hero")

  return (
    <div className="bg-gray-900">
      <Header />
      <div className="relative isolate overflow-hidden pt-14">
        <Image
          src="/images/hero.jpg"
          alt={addMetadata(t("title"))}
          width="1440"
          height="768"
          sizes="100vw"
          preload
          className="absolute inset-0 -z-10 h-full w-full object-cover brightness-50"
        />
        <Container className="py-52 md:py-24 xl:py-52">
          <h1 className="text-4xl font-semibold text-balance text-white md:text-5xl xl:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-8 text-sm font-light text-gray-300">
            {t("tagline")}
          </p>
        </Container>
        <SocialIcons className="mx-auto flex max-w-137.5 gap-8 p-4 text-white md:max-w-none md:px-8 lg:py-8 xl:px-16" />
      </div>
    </div>
  )
}
