import { NewsMediaPageView } from "@/components/pages/news-media-page";
import { type Locale } from "@/data/i18n";

export default async function LocalizedManifestoPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return <NewsMediaPageView locale={locale} />;
}
