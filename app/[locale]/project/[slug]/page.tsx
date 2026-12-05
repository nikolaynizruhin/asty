import { Suspense } from "react"
import { getTranslations } from "next-intl/server"
import DynamicMarker from "@/components/dynamic-marker"
import Footer from "@/components/footer"
import Body, { Skeleton } from "@/components/project/body"
import { projects } from "@/lib/fixtures"
import { getProjectBySlug } from "@/lib/projects"
import type { Metadata } from "next"
import {
  addRobots,
  getAlternates,
  getLocalizedUrl,
  getSentence,
} from "@/lib/utils"
import app from "@/config/app"
import Contact from "@/components/contact"
export async function generateMetadata(props: {
  params: Promise<{ locale: string; slug: string }>
  searchParams: Promise<object>
}): Promise<Metadata> {
  const searchParams = await props.searchParams
  const params = await props.params
  const project = getProjectBySlug(params.slug, params.locale)
  const t = await getTranslations({
    locale: params.locale,
    namespace: "Project",
  })

  const href = `/project/${project?.slug}`

  const metadata: Metadata = {
    title: project?.title,
    description: t("metaDescription", {
      concept: getSentence(project?.concept ?? ""),
    }),
    alternates: getAlternates(params.locale, href),
    openGraph: {
      title: project?.title,
      description: getSentence(project?.concept ?? ""),
      url: getLocalizedUrl(params.locale, href),
      images: [
        { url: app.url + "/images/projects/" + project?.slug + "/hero.jpg" },
      ],
    },
  }

  return addRobots(metadata, searchParams)
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export default function Project(props: { params: Promise<{ slug: string }> }) {
  return (
    <>
      <Suspense fallback={<Skeleton />}>
        <Body params={props.params} />
      </Suspense>
      <Contact className="pb-20 xl:pb-32" />
      <Footer isDark />
      <Suspense>
        <DynamicMarker />
      </Suspense>
    </>
  )
}
