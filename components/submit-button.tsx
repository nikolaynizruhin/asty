"use client"

import { useFormStatus } from "react-dom"
import { useTranslations } from "next-intl"
import Button from "./button"

export function SubmitButton() {
  const t = useTranslations("Form")
  const { pending } = useFormStatus()

  return (
    <Button type="submit" aria-disabled={pending} isDark>
      {pending ? t("submitting") : t("submit")}
    </Button>
  )
}
