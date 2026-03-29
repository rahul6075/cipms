import { redirect } from "next/navigation";
import { defaultLocale } from "@/data/i18n";

export default function CoreServicesRedirectPage() {
  redirect(`/${defaultLocale}/core-services`);
}
