"use server"

import sendEmail from "./mail"
import { createCareerSchema, createContactSchema } from "./validations"
import { getBuffer } from "./utils"
import { z } from "zod"
import { hasLocale } from "next-intl"
import { getTranslations } from "next-intl/server"
import { routing } from "./i18n/routing"

// Root params are not available in Server Actions, so the locale
// is submitted with the form.
async function getValidationTranslations(formData: FormData) {
  const locale = formData.get("locale")

  return getTranslations({
    locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
    namespace: "Validation",
  })
}

export type ContactState = {
  errors?: {
    name?: string[]
    email?: string[]
    message?: string[]
    terms?: string[]
  }
  success: boolean
}

export async function sendContactEmail(
  prevState: ContactState,
  formData: FormData
) {
  const t = await getValidationTranslations(formData)
  const validatedFields = createContactSchema(t).safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    terms: formData.get("terms"),
  })

  if (!validatedFields.success) {
    return {
      success: false,
      errors: z.flattenError(validatedFields.error).fieldErrors,
    }
  }

  await sendEmail(
    "Контактна форма",
    `
      Ім'я: ${formData.get("name")}\n
      Email: ${formData.get("email")}\n
      Повідомлення: ${formData.get("message")}
    `
  )

  return { success: true }
}

export type CareerState = {
  errors?: {
    name?: string[]
    email?: string[]
    phone?: string[]
    resume?: string[]
    terms?: string[]
  }
  success: boolean
}

export async function sendCareerEmail(
  prevState: CareerState,
  formData: FormData
) {
  const t = await getValidationTranslations(formData)
  const validatedFields = createCareerSchema(t).safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    resume: formData.get("resume"),
    terms: formData.get("terms"),
  })

  if (!validatedFields.success) {
    return {
      success: false,
      errors: z.flattenError(validatedFields.error).fieldErrors,
    }
  }

  const resume = formData.get("resume") as File

  await sendEmail(
    "Відгук на ваканцію",
    `
      Ім'я: ${formData.get("name")}\n
      Email: ${formData.get("email")}\n
      Телефон: ${formData.get("phone")}
    `,
    [
      {
        filename: "resume.pdf",
        content: await getBuffer(resume),
      },
    ]
  )

  return { success: true }
}
