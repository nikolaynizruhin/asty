import { Image as ProjectImageType } from "@/lib/definitions"
import Image from "next/image"

export default function ProjectImage({ image }: { image: ProjectImageType }) {
  return (
    <div
      className={`size-full overflow-hidden ${image.isLandscape ? "aspect-3/2 md:col-span-2" : "aspect-2/3"}`}
    >
      <Image
        className="size-full object-cover object-center"
        src={image.src}
        width={image.width}
        height={image.height}
        sizes={
          image.isLandscape
            ? "(min-width: 768px) 100vw, (min-width: 550px) 518px, 100vw"
            : "(min-width: 768px) 50vw, (min-width: 550px) 518px, 100vw"
        }
        alt={image.alt}
      />
    </div>
  )
}
