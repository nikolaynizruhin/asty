"use client"

import { useActionState } from "react"
import { useLocale, useTranslations } from "next-intl"
import Modal from "@/components/modal"
import Input from "@/components/input"
import { DialogTitle } from "@headlessui/react"
import { sendContactEmail } from "@/lib/actions"
import { useThankModal } from "@/lib/hooks"
import Heading from "./heading"
import { SubmitButton } from "./submit-button"
import TermsCheckbox from "./terms-checkbox"

export default function ContactModal({
  open,
  setOpen,
  setOpenThank,
}: {
  open: boolean
  setOpen: (open: boolean) => void
  setOpenThank: (open: boolean) => void
}) {
  const t = useTranslations()
  const locale = useLocale()
  const [state, action] = useActionState(sendContactEmail, {
    success: false,
    errors: {},
  })

  useThankModal(state.success, setOpen, setOpenThank)

  return (
    <Modal open={open} setOpen={setOpen}>
      <form action={action}>
        <input type="hidden" name="locale" value={locale} />
        <DialogTitle as="div">
          <Heading className="mb-9 md:max-w-87.5 xl:mb-20">
            {t("Contact.modalHeading")}
          </Heading>
        </DialogTitle>
        <div className="grid grid-cols-1 gap-x-10 gap-y-7 md:mr-6 md:grid-cols-2 xl:mr-24 xl:gap-x-40">
          <Input
            name="name"
            label={t("Form.name")}
            required
            errors={state.errors?.name}
          />
          <Input
            name="message"
            label={t("Form.message")}
            required
            errors={state.errors?.message}
          />
          <Input
            name="email"
            label={t("Form.email")}
            required
            errors={state.errors?.email}
          />
        </div>
        <TermsCheckbox errors={state.errors?.terms} />
        <SubmitButton />
      </form>
    </Modal>
  )
}
