import type { routing } from "./i18n/routing"

export type Locale = (typeof routing.locales)[number]

export type Localized = Record<Locale, string>

export interface Detail {
  icon: string
  name: string
  value: string
}

export interface Contact {
  index: number
  name: string
  href: string
  target: string
  text: string
}

export interface MediaObject {
  id?: number
  name: string
  description: string
  icon: string
}

export interface Image {
  src: string
  alt: string
  width: number
  height: number
  isLandscape: boolean
}

export interface CategoryLink {
  name: string
  image: string
  href: string
}

export interface Filter {
  key: "all" | Category
  href: string
}

export type Category = "architecture" | "interior" | "commerce"

export interface ProjectFixture {
  id: number
  slug: string
  name: Localized
  title: Localized
  description: Localized
  concept: Localized
  overview?: Localized
  category: Category
  location: Localized
  area: Localized
  date: Localized
  style: Localized
  updatedAt: string
}

type LocalizedKey =
  | "name"
  | "title"
  | "description"
  | "concept"
  | "location"
  | "area"
  | "date"
  | "style"

export type Project = Omit<ProjectFixture, LocalizedKey | "overview"> &
  Record<LocalizedKey, string> & { overview?: string }
