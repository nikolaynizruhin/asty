import { z } from "zod"

type Translate = (key: string) => string

function createTerms(t: Translate) {
  return z.any().refine((terms) => terms, t("terms"))
}

export function createContactSchema(t: Translate) {
  return z.object({
    name: z.string().min(1, {
      error: t("nameRequired"),
    }),
    email: z.email({
      error: t("emailInvalid"),
    }),
    message: z.string().min(1, {
      error: t("messageRequired"),
    }),
    terms: createTerms(t),
  })
}

export function createCareerSchema(t: Translate) {
  return z.object({
    name: z.string().min(1, {
      error: t("nameRequired"),
    }),
    email: z.email({
      error: t("emailInvalid"),
    }),
    phone: z
      .string()
      .min(10, {
        error: t("phoneInvalid"),
      })
      .optional()
      .or(z.literal("")),
    resume: z
      .any()
      .refine((file) => file?.size <= 5000000, t("resumeSize"))
      .refine((file) => file?.type === "application/pdf", t("resumeType")),
    terms: createTerms(t),
  })
}
