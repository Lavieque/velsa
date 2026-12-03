import { Fraunces, Archivo } from "next/font/google";
import Link from "next/link";
import "./globals.css";

/**
 * Last-resort 404, for requests that never reach a locale: the proxy skips any
 * path containing a dot (`/index.html`, `/wp-login.php`), so those land on
 * `app/[locale]` with an invalid locale and its layout calls `notFound()`.
 * That boundary is handled here, above the locale segment, where
 * `app/layout.tsx` renders no `<html>` — so this page carries its own document
 * and cannot use next-intl, which has no request locale at this point.
 */

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const archivo = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
});

export default function NotFound() {
  return (
    <html lang="pt-PT" className={`${fraunces.variable} ${archivo.variable} h-full antialiased`}>
      <body className="grain relative flex min-h-full flex-col bg-ink font-sans text-parchment">
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-32 text-center sm:px-10">
          <span className="tnum font-display text-6xl tracking-[-0.04em] text-amber-soft sm:text-7xl">
            404
          </span>
          <h1 className="mt-6 text-balance font-display text-3xl leading-tight tracking-[-0.02em] text-parchment sm:text-4xl">
            Página não encontrada
          </h1>
          <p className="mt-4 leading-relaxed text-parchment-dim">
            A página que procura não existe ou foi movida.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-parchment-dim">
            The page you are looking for does not exist or has moved.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/pt"
              className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              Voltar ao início
            </Link>
            <Link href="/en" className="text-sm text-parchment underline">
              English
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
