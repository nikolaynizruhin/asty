import Header from "@/components/header"
import Footer from "@/components/footer"
import ContactSection from "@/components/contact"
import { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { getAlternates } from "@/lib/utils"

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await props.params
  const t = await getTranslations({ locale, namespace: "ContactPage" })

  return {
    title: t("title"),
    description: t("description"),
    alternates: getAlternates(locale, "/contact"),
  }
}

export default function Contact() {
  return (
    <>
      <Header />
      <ContactSection asPage={true} className="pt-24 pb-72 md:pt-28 xl:py-80" />
      <Footer isDark />
    </>
  )
}
