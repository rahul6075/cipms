import { redirect } from "next/navigation";
import { type Locale } from "@/data/i18n";

export default async function LocalizedNewsMediaRedirectPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  redirect(`/${locale}/manifesto`);
}
