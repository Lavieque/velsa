import { ArrowRight } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { Contact } from "@/components/Contact";
import { ContactDetails } from "@/components/ContactDetails";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Magnetic } from "@/components/Magnetic";
import { Marquee } from "@/components/Marquee";
import { OrbitGallery } from "@/components/OrbitGallery";
import { ProblemsSection } from "@/components/ProblemsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { ShowcaseBand } from "@/components/ShowcaseBand";
import { StackStrip } from "@/components/StackStrip";
import { Link } from "@/i18n/navigation";
import {
  getContent,
  getProducts,
  getProjects,
  profile,
  type Locale,
} from "@/lib/content";

/**
 * The page is built as a sequence of bands with deliberately different
 * weights, so the reader is never asked to cross three screens of the same
 * rhythm:
 *
 *   terrain → who → the names → the claim, pinned → the evidence →
 *   what I do → how → the work, sideways → the products → the questions →
 *   the ask
 *
 * Each band opens with the same monospaced mark, which is what lets the
 * shapes differ this much and still read as one document.
 */
export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getContent(locale);

  // The strip is the work itself — the projects delivered and the products
  // built — not a wall of client logos the site cannot show.
  const names = [
    ...getProjects(locale).map((project) => project.title),
    ...getProducts(locale).map((product) => product.name),
  ];

  return (
    <>
      <Hero
        availability={content.profile.availability}
        headline={content.hero.headline}
        subhead={content.hero.subhead}
        ctaPrimary={content.hero.ctaPrimary}
        ctaSecondary={content.hero.ctaSecondary}
        eyebrow={content.profile.tagline}
        scrollCue={content.ui.scrollCue}
      />

      <Marquee items={names} label={content.sectionLabels.work} />
      <ProblemsSection locale={locale} />
      <ShowcaseBand id="services" locale={locale} />
      <OrbitGallery id="work" locale={locale} kind="work" />
      <ProcessSection locale={locale} />
      <OrbitGallery id="products" locale={locale} kind="products" />
      <StackStrip locale={locale} />
      <Faq locale={locale} />

      {/*
        The closing call and the form that answers it, side by side. Asking
        the reader to start a project and then sending them to another page
        to do it put a navigation between the decision and the act; the form
        is short enough to stand right next to the sentence that earns it.

        The direct ways of reaching me sit under the sentence, so a reader
        who would rather call, message on WhatsApp or write from their own
        mail client has them here, next to the form, instead of one page
        further on.
      */}
      <section className="border-t border-line">
        <div className="shell grid items-start gap-x-16 gap-y-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionLabel>{content.sectionLabels.contact}</SectionLabel>
              <h2 className="mt-8 max-w-[14ch] text-balance font-display text-4xl leading-[1.04] tracking-[-0.035em] text-parchment sm:text-5xl lg:text-6xl">
                {content.ctaFinal.headline}
              </h2>
              <p className="mt-6 max-w-[46ch] text-pretty leading-relaxed text-parchment-dim">
                {content.ctaFinal.subhead}
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <ContactDetails
                email={profile.email}
                phone={profile.phone}
                phoneNote={content.contact.phoneNote}
                socials={profile.socials}
              />
            </Reveal>

            <Reveal className="mt-11">
              <Magnetic>
                <Link
                  href="/contact"
                  className="btn-glow group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-medium text-parchment transition-colors duration-300 hover:border-amber hover:text-amber"
                >
                  {content.ctaFinal.cta}
                  <ArrowRight
                    aria-hidden
                    strokeWidth={2}
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Magnetic>
            </Reveal>
          </div>

          <Contact
            contact={content.contact}
            email={profile.email}
            phone={profile.phone}
            socials={profile.socials}
            variant="aside"
          />
        </div>
      </section>
    </>
  );
}
