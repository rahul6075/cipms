import type { Metadata } from "next";
import { SiteLock } from "@/components/auth/site-lock";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIPMS",
  description: "Hindi-first political campaign website setup with multilingual support readiness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className="text-slate-800 antialiased">
        <SiteLock>{children}</SiteLock>
      </body>
    </html>
  );
}
