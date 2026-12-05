import { useTranslations } from "next-intl"
import ContactButton from "@/components/contact-button"
import Container from "@/components/container"
import Heading from "@/components/heading"

export default function Contact() {
  const t = useTranslations("Projects.contact")

  return (
    <div className="bg-white pt-12 pb-14 md:pt-36 md:pb-24 xl:pt-52 xl:pb-44">
      <Container>
        <Heading className="max-w-[360px]" isDark>
          {t("heading")}
        </Heading>
        <p className="mt-10 max-w-[350px] text-sm font-light text-[#666] md:mt-14 xl:mt-10 xl:mb-28 xl:text-base">
          {t("text")}
        </p>
        <div className="mt-8 flex md:mt-14">
          <ContactButton>{t("button")}</ContactButton>
        </div>
      </Container>
    </div>
  )
}
