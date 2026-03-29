import { HomePageView } from "@/components/pages/home-page";
import { type Locale } from "@/data/i18n";

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  return <HomePageView locale={locale} />;
}
