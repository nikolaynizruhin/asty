"use client"

import { useActionState, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import Modal from "@/components/modal"
import Input from "@/components/input"
import { DialogTitle } from "@headlessui/react"
import { sendCareerEmail } from "@/lib/actions"
import { useThankModal } from "@/lib/hooks"
import Heading from "@/components/heading"
import { SubmitButton } from "@/components/submit-button"
import TermsCheckbox from "@/components/terms-checkbox"

export default function CareerModal({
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
  const [fileName, setFileName] = useState("")
  const [state, action] = useActionState(sendCareerEmail, {
    success: false,
    errors: {},
  })

  useThankModal(state.success, setOpen, setOpenThank)

  return (
    <Modal open={open} setOpen={setOpen}>
      <form action={action} onReset={() => setFileName("")}>
        <input type="hidden" name="locale" value={locale} />
        <DialogTitle as="div">
          <Heading className="mb-9 md:max-w-87.5 xl:mb-20">
            {t("Career.modalHeading")}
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
            name="email"
            label={t("Form.email")}
            required
            errors={state.errors?.email}
          />
          <Input
            name="phone"
            label={t("Form.phone")}
            errors={state.errors?.phone}
          />
          <Input
            name="resume"
            label={t("Form.resume")}
            labelClasses="hover:text-white underline underline-offset-[6px] decoration-1 cursor-pointer"
            type="file"
            accept="application/pdf"
            required
            fileName={fileName}
            onChange={(event) =>
              setFileName(event.target.files?.[0]?.name ?? "")
            }
            errors={state.errors?.resume}
          />
        </div>
        <TermsCheckbox errors={state.errors?.terms} />
        <SubmitButton />
      </form>
    </Modal>
  )
}
