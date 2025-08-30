import type { NextRequest } from 'next/server';
import arcjet from '@/libs/Arcjet';
import { detectBot } from '@arcjet/next';
import createMiddleware from 'next-intl/middleware';
import { arrAuthPath } from './constants/public-path';
import { getAccessTokenMiddleware } from './helpers/middleware';
import { routing } from './libs/i18nNavigation';
import { getLanguagePathName, removeLanguagePathName } from './utils/join-url';
import { isTokenExpired } from './utils/server/decode-token';
import { handlerRefreshToken } from './utils/server/handle-middleware';
import {
  redirectHomeMiddleware,
  redirectLoginMiddleware,
} from './utils/server/redirect-middleware';

const intlMiddleware = createMiddleware(routing);

// Improve security with Arcjet
const aj = arcjet.withRule(
  detectBot({
    mode: 'LIVE',
    // Block all bots except the following
    allow: [
      // See https://docs.arcjet.com/bot-protection/identifying-bots
      'CATEGORY:SEARCH_ENGINE', // Allow search engines
      'CATEGORY:PREVIEW', // Allow preview links to show OG images
      'CATEGORY:MONITOR', // Allow uptime monitoring services
    ],
  }),
);

export default async function middleware(
  request: NextRequest,
  // event: NextFetchEvent,
) {
  // Verify the request with Arcjet
  // Use `process.env` instead of Env to reduce bundle size in middleware
  if (process.env.ARCJET_KEY) {
    const decision = await aj.protect(request);

    // These errors are handled by the global error boundary, but you could also
    // redirect or show a custom error page
    if (decision.isDenied()) {
      if (decision.reason.isBot()) {
        throw new Error('No bots allowed');
      }
      throw new Error('Access denied');
    }
  }

  const response = intlMiddleware(request);
  const token = getAccessTokenMiddleware(request);
  const { pathname } = request.nextUrl;
  const locale = getLanguagePathName(pathname);
  const newPathName = removeLanguagePathName(pathname);
  const isAuthRoute = arrAuthPath?.includes(newPathName);
  const isExpired = isTokenExpired(token);
  if (!isExpired && isAuthRoute) {
    return redirectHomeMiddleware({ locale, request });
  }

  if (!token && !isAuthRoute) {
    return redirectLoginMiddleware({ locale, request });
  }

  if (isExpired) {
    return await handlerRefreshToken({
      locale,
      request,
      response,
      isPageLogin: isAuthRoute,
    });
  }

  return response;
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|monitoring|graphql|metadata|sitemap.xml|robots.txt|files|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
