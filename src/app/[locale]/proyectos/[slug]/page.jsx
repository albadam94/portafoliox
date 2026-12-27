import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { caseSlugs, getCase } from "@/data/case-studies";
import CaseStudy from "@/app/components/case-study/CaseStudy";

const DOMAIN = "https://www.brayanalbadam.com";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => caseSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const data = getCase(slug);
  if (!data?.published) return {};
  const t = await getTranslations({ locale, namespace: `casos.${slug}` });
  const path = `/proyectos/${slug}`;
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `${DOMAIN}/${locale}${path}`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `${DOMAIN}/${l}${path}`])),
    },
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      url: `${DOMAIN}/${locale}${path}`,
      type: "article",
      images: ["/og-image.png"],
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const data = getCase(slug);
  if (!data?.published) notFound();
  return <CaseStudy slug={slug} />;
}