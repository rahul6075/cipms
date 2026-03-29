import { redirect } from "next/navigation";
import { defaultLocale } from "@/data/i18n";

export default function ContentToolsRedirectPage() {
  redirect(`/${defaultLocale}/content-tools`);
}
