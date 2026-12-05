import { useTranslations } from "next-intl"
import Title from "@/components/title"
import Detail from "./detail"
import { Project } from "@/lib/definitions"
import Heading from "@/components/heading"
import Container from "@/components/container"
import { getProjectDetails } from "@/lib/projects"
import SocialIcons from "@/components/social-icons"

export default function About({ project }: { project: Project }) {
  const t = useTranslations("Project")
  const details = getProjectDetails(project, (key) => t(`details.${key}`))

  return (
    <div className="bg-white py-12 md:py-48 xl:py-56">
      <Title
        text={t("detailsTitle")}
        className="mx-[9vw] -mb-40 hidden md:flex"
      />
      <Container className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-2 xl:gap-8">
        <div>
          <Heading className="mb-10 max-w-82.5 xl:mb-9" isDark>
            {t("concept")}
          </Heading>
          <p className="text-base font-light text-[#666]">{project.concept}</p>
        </div>
        <div className="flex flex-col pt-10 xl:pl-24">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-1">
            {details.map((detail, index) => (
              <Detail key={index} detail={detail} />
            ))}
          </div>
          <div className="mt-14 flex items-center text-base font-light text-[#666] md:mt-16 xl:mt-24">
            {t("followUs")}
            <SocialIcons className="ml-7 flex gap-6" size={12} />
          </div>
        </div>
      </Container>
    </div>
  )
}
