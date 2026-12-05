import "../globals.css"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import MetaPixel from "@/components/meta-pixel"
import app from "@/config/app"
import { addMetadata } from "@/lib/utils"
import { NextIntlClientProvider } from "next-intl"
import { routing } from "@/lib/i18n/routing"
import { getLocale, getTranslations } from "next-intl/server"

const circe = localFont({
  src: [
    {
      path: "../../public/fonts/Circe-Bold.woff",
      weight: "700",
    },
    {
      path: "../../public/fonts/Circe-Regular.woff",
      weight: "400",
    },
    {
      path: "../../public/fonts/Circe-Light.woff",
      weight: "300",
    },
    {
      path: "../../public/fonts/Circe-ExtraLight.woff",
      weight: "100",
    },
  ],
  variable: "--font-circe",
})

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await props.params
  const t = await getTranslations({ locale, namespace: "Meta" })

  return {
    title: {
      template: addMetadata("%s"),
      default: app.name,
    },
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("summary"),
      siteName: app.name,
      images: [{ url: app.url + "/images/hero.jpg" }],
      locale: t("ogLocale"),
      type: "website",
    },
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()

  return (
    <html lang={locale} className={`${circe.variable} font-sans antialiased`}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <MetaPixel />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
