import { useTranslations } from "next-intl"
import ContactButton from "@/components/contact-button"
import Container from "@/components/container"
import Heading from "@/components/heading"
import { Contact as ContactInterface } from "@/lib/definitions"
import company from "@/config/company"
import { removeWhitespaces } from "@/lib/utils"

export default function Contact({
  className = "",
  asPage = false,
}: {
  className?: string
  asPage?: boolean
}) {
  const t = useTranslations("Contact")
  const contacts: ContactInterface[] = [
    {
      index: 1,
      name: t("email"),
      href: `mailto:${company.email}`,
      target: "_self",
      text: company.email,
    },
    {
      index: 2,
      name: t("phone"),
      href: `tel:${removeWhitespaces(company.phone)}`,
      target: "_self",
      text: company.phone,
    },
    {
      index: 3,
      name: t("address"),
      href: company.map,
      target: "_blank",
      text: t("addressValue"),
    },
  ]

  return (
    <div id="contact" className={`bg-[#1a1a1a] ${className}`}>
      <Container>
        <Heading
          as={asPage ? "h1" : "h2"}
          className="mb-12 max-w-62.5 xl:mb-14"
        >
          {t("heading")}
        </Heading>
        <div className="mr-16 grid grid-cols-2 gap-x-4 gap-y-8 sm:mr-0 sm:grid-cols-3 sm:gap-0">
          {contacts.map((contact) => (
            <ContactDetail key={contact.index} contact={contact} />
          ))}
        </div>
        <p className="mt-11 max-w-87.5 text-base font-light text-[#666] xl:mt-16">
          {t("tagline")}
        </p>
        <div className="mt-8 flex xl:mt-14">
          <ContactButton isDark>{t("button")}</ContactButton>
        </div>
      </Container>
    </div>
  )
}

function ContactDetail({ contact }: { contact: ContactInterface }) {
  return (
    <div>
      <p className="text-sm font-light text-[#666]">{contact.name}:</p>
      <a
        href={contact.href}
        target={contact.target}
        rel={contact.target === "_blank" ? "noopener noreferrer" : undefined}
        className="text-sm text-white"
      >
        {contact.text}
      </a>
    </div>
  )
}
