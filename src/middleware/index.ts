// Middleware desactivado en modo SSG (output: 'static')
// Para activar detección automática de idioma por browser:
// 1. Cambia output: 'server' en astro.config.mjs
// 2. Añade el adaptador correspondiente (@astrojs/netlify, @astrojs/vercel...)
// 3. Descomenta el código de abajo

// import { defineMiddleware } from 'astro:middleware';
// import { LOCALES, DEFAULT_LOCALE, isValidLocale } from '../i18n/index.ts';
//
// export const onRequest = defineMiddleware(({ request, redirect }, next) => {
//   const url = new URL(request.url);
//   const [, firstSegment] = url.pathname.split('/');
//   if (isValidLocale(firstSegment)) return next();
//   const skipPaths = ['/favicon', '/_astro', '/images', '/fonts', '/robots', '/sitemap'];
//   if (skipPaths.some((p) => url.pathname.startsWith(p))) return next();
//   const acceptLanguage = request.headers.get('accept-language') ?? '';
//   const browserLang = acceptLanguage
//     .split(',')
//     .map((l) => l.split(';')[0].trim().slice(0, 2).toLowerCase())
//     .find((l) => isValidLocale(l));
//   const targetLocale = browserLang ?? DEFAULT_LOCALE;
//   if (targetLocale !== DEFAULT_LOCALE) return redirect(`/${targetLocale}${url.pathname}`, 302);
//   return next();
// });

export const onRequest = (_: unknown, next: () => Promise<Response>) => next();
