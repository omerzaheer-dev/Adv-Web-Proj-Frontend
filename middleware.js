// import { NextResponse } from "next/server";

// export function middleware(request) {
//   const token = request.cookies.get("Accesstoken")?.value;
//   const { pathname } = request.nextUrl;

//   // Skip static files, API routes, and assets
//   if (
//     pathname.startsWith("/_next") ||
//     pathname.startsWith("/api") ||
//     pathname.startsWith("/favicon") ||
//     pathname.includes(".")
//   ) {
//     return NextResponse.next();
//   }

//   // Define route types
//   const publicRoutes = ["/", "/login", "/register"];
//   const isPublicRoute = publicRoutes.includes(pathname);
//   const isAuthRoute = pathname === "/login" || pathname === "/register";

//   // No token - allow public routes, redirect others to login
//   if (!token) {
//     if (isPublicRoute) {
//       return NextResponse.next();
//     }
//     const loginUrl = new URL("/login", request.url);
//     loginUrl.searchParams.set("callbackUrl", pathname);
//     return NextResponse.redirect(loginUrl);
//   }

//   // Has token - redirect away from auth routes to dashboard
//   if (token && isAuthRoute) {
//     return NextResponse.redirect(new URL("/dashboard", request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     /*
//      * Match all paths except:
//      * - _next/static (static files)
//      * - _next/image (image optimization)
//      * - favicon.ico
//      * - public files
//      */
//     "/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.svg$).*)",
//   ],
// };

import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("Accesstoken")?.value;
  const { pathname } = request.nextUrl;

  // Skip static files and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // Define public routes
  const publicRoutes = ["/", "/login", "/register"];
  const isPublicRoute = publicRoutes.includes(pathname);

  // No token and trying to access protected route
  if (!token && !isPublicRoute) {
    const url = new URL("/login", request.url);
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  // Has token and trying to access login/register
  if (token && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api routes
     */
    "/((?!_next/static|_next/image|favicon.ico|api).*)",
  ],
};
