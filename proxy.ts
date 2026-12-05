import createMiddleware from "next-intl/middleware"
import { NextResponse, type NextRequest } from "next/server"
import { projects, categories } from "@/lib/fixtures"
import { routing } from "@/lib/i18n/routing"

const handleI18nRouting = createMiddleware(routing)

// The project and category pages read their params inside <Suspense> so their
// shells can be prefetched, which means a `notFound()` there streams too late
// to set a status. Unknown paths are rejected here instead, before rendering.
const slugs = new Set(projects.map((project) => project.slug))
const locales = new Set<string>(routing.locales)

function isKnown(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean)

  if (segments.length > 0 && locales.has(segments[0])) {
    segments.shift()
  }

  if (segments[0] === "projects") {
    return (
      segments.length === 1 ||
      (segments.length === 2 &&
        (categories as readonly string[]).includes(segments[1]))
    )
  }

  if (segments[0] === "project") {
    return segments.length === 2 && slugs.has(segments[1])
  }

  return true
}

export function proxy(request: NextRequest) {
  if (!isKnown(request.nextUrl.pathname)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url))
  }

  return handleI18nRouting(request)
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
}
