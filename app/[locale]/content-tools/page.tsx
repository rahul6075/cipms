import { ContentToolsPageView } from "@/components/pages/content-tools-page";
import { type Locale } from "@/data/i18n";

export default async function LocalizedContentToolsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return <ContentToolsPageView locale={locale} />;
}
