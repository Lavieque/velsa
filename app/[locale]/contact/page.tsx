import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { SplitWords } from "@/components/SplitWords";
import { Contact } from "@/components/Contact";
import { getContent, profile, type Locale } from "@/lib/content";
import { staticPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return staticPageMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getContent(locale);
  const { contact } = content;

  return (
    <>
      {/* The point of this page is the form, and on a laptop the form
          was below the fold: the title alone took the first screen. The
          header is still the page's own, just sized so that what the
          reader came to use is in front of them when they arrive. */}
      <section className="shell pb-8 pt-28 sm:pt-32">
        <Reveal as="div" reveal="load">
          <SectionLabel>{content.sectionLabels.contact}</SectionLabel>
        </Reveal>

        <h1 className="mt-6 max-w-[16ch] text-balance font-display text-[2.25rem] leading-[1.0] tracking-[-0.045em] text-parchment sm:text-5xl lg:text-[3.5rem]">
          <SplitWords text={contact.headline} startIndex={1} />
        </h1>

        <Reveal
          as="p"
          reveal="load"
          className="mt-5 max-w-[52ch] text-pretty leading-relaxed text-parchment-dim"
        >
          {contact.subhead}
        </Reveal>
      </section>
      <Contact
        contact={contact}
        email={profile.email}
        phone={profile.phone}
        socials={profile.socials}
      />
    </>
  );
}
