import { SystemOverviewPageView } from "@/components/pages/system-overview-page";
import { type Locale } from "@/data/i18n";

export default async function LocalizedSystemOverviewPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return <SystemOverviewPageView locale={locale} />;
}
