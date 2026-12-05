import { getNextProject, getPreviousProject } from "@/lib/projects"
import { Project } from "@/lib/definitions"
import { useTranslations } from "next-intl"
import { Link } from "@/lib/i18n/navigation"

export default function Pagination({ project }: { project: Project }) {
  const t = useTranslations("Project")

  return (
    <div className="bg-[#1a1a1a]">
      <div className="mx-auto flex max-w-[550px] justify-between px-4 pt-14 pb-14 text-sm text-white md:max-w-none md:px-8 md:font-bold xl:px-16 xl:pb-28 xl:text-lg">
        <Link
          href={`/project/${getPreviousProject(project)?.slug}`}
          prefetch={true}
        >
          {t("previous")}
        </Link>
        <Link
          href={`/project/${getNextProject(project)?.slug}`}
          prefetch={true}
        >
          {t("next")}
        </Link>
      </div>
    </div>
  )
}
