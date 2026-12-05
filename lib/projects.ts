import fs from "fs"
import { hasLocale } from "next-intl"
import {
  Category,
  Image,
  Project,
  ProjectFixture,
  Detail,
  Locale,
} from "./definitions"
import { projects } from "./fixtures"
import { routing } from "./i18n/routing"
import { addMetadata } from "./utils"

function localize(project: ProjectFixture, locale: string): Project {
  const current: Locale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale

  return {
    ...project,
    name: project.name[current],
    title: project.title[current],
    description: project.description[current],
    concept: project.concept[current],
    overview: project.overview?.[current],
    location: project.location[current],
    area: project.area[current],
    date: project.date[current],
    style: project.style[current],
  }
}

export function getProjectBySlug(
  slug: string,
  locale: string
): Project | undefined {
  const project = projects.find((project) => project.slug === slug)

  return project && localize(project, locale)
}

export function getProjectsByCategory(
  locale: string,
  category?: Category
): Project[] {
  return projects
    .filter((project) => !category || project.category === category)
    .map((project) => localize(project, locale))
}

export function getNextProject(
  project: Pick<Project, "id">
): ProjectFixture | undefined {
  const lastProject = projects.at(-1)

  return project.id === lastProject?.id
    ? projects.at(0)
    : projects.at(project.id)
}

export function getPreviousProject(
  project: Pick<Project, "id">
): ProjectFixture | undefined {
  const firstProject = projects.at(0)

  return project.id === firstProject?.id
    ? projects.at(-1)
    : projects.at(project.id - 2)
}

export function getProjectDetails(
  project: Project,
  t: (key: string) => string
): Detail[] {
  const style =
    project.category === "architecture"
      ? t("architectureStyle")
      : t("designStyle")

  return [
    {
      icon: "geo-alt",
      name: t("location"),
      value: project.location,
    },
    {
      icon: "houses",
      name: t("area"),
      value: project.area,
    },
    {
      icon: "calendar3",
      name: t("date"),
      value: project.date,
    },
    {
      icon: "vector-pen",
      name: style,
      value: project.style,
    },
  ]
}

export function getProjectImages(
  project: Project,
  getAlt: (number: number) => string
): Image[] {
  return fs
    .readdirSync(process.cwd() + "/public/images/projects/" + project.slug)
    .filter((image) => image.endsWith(".jpg") && image !== "hero.jpg")
    .map((image, index) => {
      const isLandscape =
        project.category !== "interior" || ["4.jpg", "7.jpg"].includes(image)

      return {
        src: "/images/projects/" + project.slug + "/" + image,
        alt: addMetadata(getAlt(index + 1)),
        width: isLandscape ? 1920 : 1080,
        height: isLandscape ? 1080 : 1920,
        isLandscape,
      }
    })
}
