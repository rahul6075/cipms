"use client";

import { ShieldCheck, LockKeyhole } from "lucide-react";
import { usePathname } from "next/navigation";
import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { defaultLocale, supportedLocales, type Locale } from "@/data/i18n";

const AUTH_STORAGE_KEY = "cipms.isAuthenticated";
const SITE_PASSWORD = "Pankaj@123!";

type SiteLockProps = {
  children: ReactNode;
};

const siteLockCopy: Record<
  Locale,
  {
    badge: string;
    title: string;
    description: string;
    label: string;
    placeholder: string;
    submit: string;
    hint: string;
    error: string;
    checking: string;
  }
> = {
  hi: {
    badge: "सुरक्षित प्रवेश",
    title: "CIPMS वेबसाइट लॉक्ड है",
    description:
      "वेबसाइट देखने के लिए पासवर्ड दर्ज करें। सफल प्रवेश के बाद वेबसाइट रिफ्रेश पर खुली रहेगी, लेकिन टैब या विंडो बंद होने पर फिर से लॉक हो जाएगी।",
    label: "पासवर्ड",
    placeholder: "पासवर्ड दर्ज करें",
    submit: "वेबसाइट खोलें",
    hint: "यह लॉक केवल मौजूदा ब्राउज़र सेशन तक सक्रिय रहेगा।",
    error: "पासवर्ड सही नहीं है। कृपया फिर से प्रयास करें।",
    checking: "सत्यापन हो रहा है...",
  },
  en: {
    badge: "Protected Access",
    title: "CIPMS Website Is Locked",
    description:
      "Enter the password to access the website. After successful unlock, it will stay open on refresh but lock again once the tab or window is closed.",
    label: "Password",
    placeholder: "Enter password",
    submit: "Open Website",
    hint: "This lock remains active only for the current browser session.",
    error: "The password is incorrect. Please try again.",
    checking: "Checking access...",
  },
};

function getLocaleFromPath(pathname: string | null): Locale {
  const routeSegment = pathname?.split("/").filter(Boolean)[0];

  if (routeSegment && supportedLocales.includes(routeSegment as Locale)) {
    return routeSegment as Locale;
  }

  return defaultLocale;
}

export function SiteLock({ children }: SiteLockProps) {
  const pathname = usePathname();
  const locale = useMemo(() => getLocaleFromPath(pathname), [pathname]);
  const copy = siteLockCopy[locale];

  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const hasAccess = window.sessionStorage.getItem(AUTH_STORAGE_KEY) === "true";

    setIsAuthenticated(hasAccess);
    setIsChecking(false);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (password === SITE_PASSWORD) {
      window.sessionStorage.setItem(AUTH_STORAGE_KEY, "true");
      setIsAuthenticated(true);
      setPassword("");
      setError("");
      return;
    }

    setError(copy.error);
  }

  if (isChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <div className="rounded-full border border-white/80 bg-white/80 px-5 py-2 text-sm font-medium text-slate-700 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur">
          {copy.checking}
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.18),transparent_22rem),radial-gradient(circle_at_bottom_right,rgba(21,128,61,0.14),transparent_26rem)]" />
      <Card className="relative w-full max-w-xl border-white/70 bg-white/92 shadow-[0_35px_80px_rgba(15,23,42,0.14)]">
        <CardHeader className="space-y-4 pb-4 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(245,158,11,0.16),rgba(21,128,61,0.14))] text-slate-900 shadow-inner">
            <ShieldCheck className="size-8" />
          </div>
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
            <LockKeyhole className="size-3.5" />
            {copy.badge}
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl sm:text-3xl">{copy.title}</CardTitle>
            <CardDescription className="mx-auto max-w-lg text-base leading-7 text-slate-600">
              {copy.description}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="site-password">{copy.label}</Label>
              <Input
                id="site-password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) {
                    setError("");
                  }
                }}
                placeholder={copy.placeholder}
                autoComplete="current-password"
              />
            </div>
            {error ? (
              <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {error}
              </p>
            ) : null}
            <Button className="w-full" size="lg" type="submit">
              {copy.submit}
            </Button>
            <p className="text-center text-sm leading-6 text-slate-500">{copy.hint}</p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
