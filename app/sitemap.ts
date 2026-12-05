import { projects, categories } from "@/lib/fixtures"
import { routing } from "@/lib/i18n/routing"
import { getLocalizedUrl } from "@/lib/utils"
import { MetadataRoute } from "next"

const pagesUpdatedAt = "2024-03-05"

function localize(href: string, lastModified: string): MetadataRoute.Sitemap {
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((locale) => [locale, getLocalizedUrl(locale, href)])
  )

  languages["x-default"] = getLocalizedUrl(routing.defaultLocale, href)

  return routing.locales.map((locale) => ({
    url: getLocalizedUrl(locale, href),
    lastModified,
    alternates: { languages },
  }))
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localize("/", pagesUpdatedAt),
    ...localize("/contact", pagesUpdatedAt),
    ...localize("/projects", pagesUpdatedAt),
    ...categories.flatMap((category) =>
      localize(`/projects/${category}`, pagesUpdatedAt)
    ),
    ...projects.flatMap((project) =>
      localize(`/project/${project.slug}`, project.updatedAt)
    ),
  ]
}
