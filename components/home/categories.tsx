import { useTranslations } from "next-intl"
import { CategoryLink } from "@/lib/definitions"
import { Link } from "@/lib/i18n/navigation"
import { addMetadata } from "@/lib/utils"
import Image from "next/image"

const categories: (Omit<CategoryLink, "name"> & { key: string })[] = [
  {
    key: "architecture",
    image: "/images/categories/architecture.jpg",
    href: "/projects/architecture",
  },
  {
    key: "interior",
    image: "/images/categories/interior.jpg",
    href: "/projects/interior",
  },
  {
    key: "commerce",
    image: "/images/categories/commerce.jpg",
    href: "/projects/commerce",
  },
]

export default function Categories() {
  const t = useTranslations("Categories")

  return (
    <div className="mx-auto grid max-w-xl auto-rows-fr grid-cols-1 md:max-w-none md:grid-cols-3">
      {categories.map((category, index) => (
        <Category
          key={index}
          category={{ ...category, name: t(category.key) }}
        />
      ))}
    </div>
  )
}

function Category({ category }: { category: CategoryLink }) {
  return (
    <Link href={category.href}>
      <div className="relative isolate flex flex-col justify-end overflow-hidden bg-gray-900 px-4 py-20 md:py-44 xl:py-96">
        <Image
          src={category.image}
          width="720"
          height="1280"
          sizes="(min-width: 768px) 33vw, (min-width: 576px) 576px, 100vw"
          alt={addMetadata(category.name)}
          loading="eager"
          className="absolute inset-0 -z-10 h-full w-full object-cover brightness-30"
        />
        <h3 className="text-[28px] leading-8.25 font-bold text-white md:text-center md:text-2xl xl:text-4xl">
          {category.name}
        </h3>
      </div>
    </Link>
  )
}
