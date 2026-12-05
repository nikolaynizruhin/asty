import { Metadata } from "next"
import { Suspense } from "react"
import { getTranslations } from "next-intl/server"
import DynamicMarker from "@/components/dynamic-marker"
import Footer from "@/components/footer"
import Hero from "@/components/home/hero"
import About from "@/components/home/about"
import Categories from "@/components/home/categories"
import Steps from "@/components/home/steps"
import Career from "@/components/home/career"
import Contact from "@/components/contact"
import Services from "@/components/home/services"
import { addRobots, getAlternates } from "@/lib/utils"
import StructuredData from "@/components/home/structured-data"

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
  searchParams: Promise<object>
}): Promise<Metadata> {
  const searchParams = await props.searchParams
  const { locale } = await props.params
  const t = await getTranslations({ locale, namespace: "Meta" })
  const metadata: Metadata = {
    title: t("title"),
    description: t("description"),
    alternates: getAlternates(locale, "/"),
  }

  return addRobots(metadata, searchParams)
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Categories />
      <Steps />
      <Services />
      <Career />
      <Contact className="py-20 xl:py-32" />
      <Footer isDark />
      <StructuredData />
      <Suspense>
        <DynamicMarker />
      </Suspense>
    </>
  )
}
