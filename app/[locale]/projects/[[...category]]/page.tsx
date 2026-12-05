import { Suspense } from "react"
import { getTranslations } from "next-intl/server"
import Header from "@/components/header"
import DynamicMarker from "@/components/dynamic-marker"
import Footer from "@/components/footer"
import Contact from "@/components/projects/contact"
import { default as ContactFooter } from "@/components/contact"
import ProjectList from "@/components/projects/projects"
import { Category } from "@/lib/definitions"
import { categories } from "@/lib/fixtures"
import { Metadata } from "next"
import { addRobots, getAlternates, getLocalizedUrl } from "@/lib/utils"
import app from "@/config/app"

const categoryImages: Record<Category, string> = {
  architecture: "architecture.jpg",
  interior: "interior.jpg",
  commerce: "commerce.jpg",
}

export async function generateMetadata(props: {
  params: Promise<{ locale: string; category?: Category[] }>
  searchParams: Promise<object>
}): Promise<Metadata> {
  const searchParams = await props.searchParams
  const params = await props.params
  const category = params?.category?.[0]
  const t = await getTranslations({
    locale: params.locale,
    namespace: `Projects.meta.${category ?? "default"}`,
  })
  const title = t("title")
  const description = t("description")
  const image = category && categoryImages[category]
  const href = category ? `/projects/${category}` : "/projects"

  const metadata = {
    title,
    description,
    alternates: getAlternates(params.locale, href),
    openGraph: {
      title,
      description,
      url: getLocalizedUrl(params.locale, href),
      ...(image && {
        images: [{ url: app.url + "/images/categories/" + image }],
      }),
    },
  }

  return addRobots(metadata, searchParams)
}

export function generateStaticParams(): { category: Category[] }[] {
  return [
    { category: [] },
    ...categories.map((category) => ({ category: [category] })),
  ]
}

export default function Projects(props: {
  params: Promise<{ category?: Category[] }>
}) {
  return (
    <>
      <Header isDark />
      <ProjectList params={props.params} />
      <Contact />
      <ContactFooter className="py-20 xl:py-32" />
      <Footer isDark />
      <Suspense>
        <DynamicMarker />
      </Suspense>
    </>
  )
}
