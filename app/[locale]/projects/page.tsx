import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { OrbitGallery } from "@/components/OrbitGallery";
import type { Locale } from "@/lib/content";
import { staticPageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return staticPageMetadata(locale, "projects", "/projects");
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      {/* The ring carries the page title and every card is a link, so it
          is the index rather than a picture of one. */}
      <OrbitGallery locale={locale} kind="work" headingLevel="h1" />

    </>
  );
}
