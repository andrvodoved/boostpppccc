import { NextResponse, type NextRequest } from "next/server";

/**
 * Канонический вид URL сайта — со слэшем в конце (/kak-povysit-fps-v-igrah/).
 * Адреса без слэша получают постоянный редирект (308). API и файлы не затрагиваются.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/" || pathname.endsWith("/")) return NextResponse.next();
  const { search } = request.nextUrl;
  const target = new URL(`${pathname}/${search}`, request.url);
  return NextResponse.redirect(target, 308);
}

export const config = {
  // /site — внешняя страница программы Boost Net: обслуживается за пределами этого приложения, редирект не нужен
  matcher: ["/((?!api|_next|site|.*\\..*).*)"],
};
