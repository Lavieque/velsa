import { Link } from "@/i18n/navigation";
import { PixelWordmark } from "./PixelWordmark";
import type { AppPathname } from "@/i18n/routing";
import {
  getContent,
  getProducts,
  getProjects,
  getServices,
  profile,
  type Locale,
} from "@/lib/content";

type FooterLink =
  | { label: string; href: AppPathname; params?: Record<string, string> }
  | { label: string; href: string; external: true };

export function Footer({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: content.nav.find((n) => n.key === "services")!.label,
      links: getServices(locale).map((item) => ({
        label: item.title,
        href: "/services/[slug]" as const,
        params: { slug: item.slug },
      })),
    },
    {
      title: content.nav.find((n) => n.key === "products")!.label,
      links: getProducts(locale).map((product) => ({
        label: product.name,
        href: "/products/[slug]" as const,
        params: { slug: product.slug },
      })),
    },
    {
      title: content.nav.find((n) => n.key === "projects")!.label,
      links: getProjects(locale).map((project) => ({
        label: project.title,
        href: "/projects/[slug]" as const,
        params: { slug: project.slug },
      })),
    },
    {
      title: content.ui.footerCompany,
      links: [
        { label: content.nav.find((n) => n.key === "about")!.label, href: "/about" },
        { label: content.nav.find((n) => n.key === "contact")!.label, href: "/contact" },
        { label: content.legal.privacyTitle, href: "/privacy" },
        { label: content.legal.cookiesTitle, href: "/cookies" },
      ],
    },
    {
      title: content.ui.footerSocials,
      links: profile.socials.map((social) => ({
        label: social.label,
        href: social.href,
        external: true as const,
      })),
    },
  ];

  return (
    <footer className="border-t border-line">
      {/* The name, one last time, at the size the brand never gets anywhere
          else on the page — and the only thing on the site a reader can put
          their hands into. */}
      <div className="shell pt-20 sm:pt-28">
        <div className="h-[22vw] max-h-64 min-h-28 w-full">
          <PixelWordmark text={profile.brandShort} />
        </div>
      </div>

      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 border-t border-line pt-16 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1fr_1fr]">
          <div>
            <span className="font-display text-xl text-parchment">
              {profile.brandShort}
              <span className="text-amber">.</span>
            </span>
            <p className="label mt-3 max-w-xs text-parchment-dim">
              {content.profile.tagline}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-parchment-dim">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="underline-draw transition-colors hover:text-parchment"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.tel}`}
                  className="underline-draw tnum transition-colors hover:text-parchment"
                >
                  {profile.phone.display}
                </a>{" "}
                <span className="text-xs">{content.contact.phoneNote}</span>
              </li>
              <li>
                <a
                  href={profile.phone.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-draw transition-colors hover:text-parchment"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="label text-parchment">{column.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-parchment-dim">
                {column.links.map((link) =>
                  "external" in link ? (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline-draw transition-colors hover:text-parchment"
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : (
                    // Not `href`-plus-slug: that key reads as a path, and the RSC
                    // payload in the HTML carries it, so Google crawled
                    // /services/[slug]-maintenance-support and logged a 404.
                    <li key={link.params?.slug ?? link.href}>
                      <Link
                        href={
                          link.params
                            ? /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
                              ({ pathname: link.href, params: link.params } as any)
                            : link.href
                        }
                        className="underline-draw transition-colors hover:text-parchment"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        <p className="label mt-16 border-t border-line pt-8 text-parchment-dim">
          © {new Date().getFullYear()} {profile.brand}.
        </p>
      </div>
    </footer>
  );
}
