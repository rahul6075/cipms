import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getContentToolsContent } from "@/data/content-tools";
import { defaultLocale, type Locale } from "@/data/i18n";

type ContentToolsPageViewProps = {
  locale?: Locale;
};

export function ContentToolsPageView({
  locale = defaultLocale,
}: ContentToolsPageViewProps) {
  const content = getContentToolsContent(locale);

  return (
    <div className="flex w-full flex-col gap-8 lg:gap-12">
      <section className="animate-fade-up rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur sm:p-8 lg:p-10">
        <div className="max-w-4xl space-y-5">
          <Badge variant="muted" className="w-fit rounded-full">
            {content.eyebrow}
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {content.title}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600">
            {content.description}
          </p>
        </div>
      </section>

      <section className="animate-fade-up animate-fade-up-delay-1 space-y-6">
        <div className="max-w-2xl space-y-3">
          <Badge className="w-fit border-violet-200 bg-violet-50 text-violet-700">
            {content.sectionTitle}
          </Badge>
          <p className="text-base leading-7 text-slate-600">
            {content.sectionDescription}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {content.tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card
                key={tool.title}
                className="group h-full rounded-[1.75rem] border-slate-200 bg-white/90 transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
              >
                <CardHeader>
                  <div className={`inline-flex rounded-2xl border px-4 py-4 ${tool.accent}`}>
                    <Icon className="size-6" />
                  </div>
                  <CardTitle className="mt-4 text-2xl">{tool.title}</CardTitle>
                  <CardDescription className="text-base leading-7">
                    {tool.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                    {content.cardNote}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
