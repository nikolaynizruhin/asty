import app from "@/config/app"
import { Metadata } from "next"
import { Category } from "./definitions"
import { categories } from "./fixtures"
import { getPathname } from "./i18n/navigation"
import { routing } from "./i18n/routing"

export async function getBuffer(file: File): Promise<Buffer> {
  const fileBuffer = await file.arrayBuffer()

  return Buffer.from(fileBuffer)
}

export function isEmpty(object: object): boolean {
  return Object.keys(object).length === 0
}

export function getSentence(text: string): string {
  return text.split(". ", 1)[0]
}

export function removeWhitespaces(text: string): string {
  return text.replace(/\s+/g, "")
}

export function addRobots(metadata: Metadata, searchParams: object): Metadata {
  if (!isEmpty(searchParams)) {
    metadata.robots = { index: false, follow: true }
  }

  return metadata
}

export function addMetadata(text: string): string {
  return text + " | " + app.name
}

export function isCategory(
  category: Category | undefined
): category is Category {
  if (!category) {
    return true
  }

  return categories.includes(category)
}

export function getLocalizedUrl(locale: string, href: string): string {
  return app.url + getPathname({ locale, href })
}

export function getAlternates(
  locale: string,
  href: string
): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((alternate) => [
      alternate,
      getLocalizedUrl(alternate, href),
    ])
  )

  languages["x-default"] = getLocalizedUrl(routing.defaultLocale, href)

  return { canonical: getLocalizedUrl(locale, href), languages }
}
