import { CoreServicesPageView } from "@/components/pages/core-services-page";
import { type Locale } from "@/data/i18n";

export default async function LocalizedCoreServicesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return <CoreServicesPageView locale={locale} />;
}
