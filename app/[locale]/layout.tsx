import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { isLocale } from "@/lib/locale-routing";

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} />
      <main className="mx-auto flex min-h-0 w-[min(92vw,1440px)] flex-1 px-4 py-12 sm:px-6 lg:px-8 lg:py-16 2xl:w-[80vw]">
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  );
}
