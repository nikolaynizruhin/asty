import { Project as ProjectType } from "@/lib/definitions"
import { addMetadata } from "@/lib/utils"
import Image from "next/image"
import { Link } from "@/lib/i18n/navigation"

export default function Project({ project }: { project: ProjectType }) {
  return (
    <Link
      href={`/project/${project.slug}`}
      prefetch={true}
      className="group relative"
    >
      <h2 className="absolute bottom-0 z-10 p-6 text-2xl font-bold text-[#f2f2f2] opacity-0 transition-opacity duration-300 ease-in group-hover:opacity-100">
        {project.name}
      </h2>
      <Image
        className="aspect-325/232 w-full object-cover brightness-80 transition-all duration-300 ease-in group-hover:brightness-30"
        src={`/images/projects/${project.slug}/hero.jpg`}
        width="325"
        height="232"
        sizes="(min-width: 768px) 25vw, (min-width: 550px) 518px, 100vw"
        alt={addMetadata(project.name)}
      />
    </Link>
  )
}
