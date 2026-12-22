import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "@/lib/site";

// Manda "/" y cualquier ruta sin idioma a /es o /en según el navegador; si no es español, inglés.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) return NextResponse.next();
  const accept = req.headers.get("accept-language") ?? "";
  const locale = /^\s*es\b/i.test(accept) ? "es" : DEFAULT_LOCALE;
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|brand|icon|apple-icon|manifest.webmanifest|robots.txt|sitemap.xml|favicon.ico).*)"],
};
