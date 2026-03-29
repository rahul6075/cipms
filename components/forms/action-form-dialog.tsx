"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { type ReactNode } from "react";
import { type Locale } from "@/data/i18n";
import {
  type ActionFormType,
  getActionFormContent,
} from "@/data/action-forms";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

type ActionFormDialogProps = {
  locale: Locale;
  type: ActionFormType;
  triggerLabel?: string;
  triggerVariant?: ButtonProps["variant"];
  triggerSize?: ButtonProps["size"];
  triggerClassName?: string;
  triggerIcon?: ReactNode;
};

type FormState = {
  fullName: string;
  mobile: string;
  email: string;
  role: string;
  organization: string;
  state: string;
  constituency: string;
  interest: string;
  requestType: string;
  category: string;
  preferredTime: string;
  message: string;
};

const STORAGE_KEY = "cipms.form_submissions";

const initialState: FormState = {
  fullName: "",
  mobile: "",
  email: "",
  role: "",
  organization: "",
  state: "",
  constituency: "",
  interest: "",
  requestType: "",
  category: "",
  preferredTime: "",
  message: "",
};

export function ActionFormDialog({
  locale,
  type,
  triggerLabel,
  triggerVariant = "default",
  triggerSize = "default",
  triggerClassName,
  triggerIcon,
}: ActionFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>(initialState);
  const [mounted, setMounted] = useState(false);
  const content = useMemo(() => getActionFormContent(locale, type), [locale, type]);
  const prefix = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function resetForm() {
    setForm(initialState);
    setSubmitted(false);
  }

  function saveSubmission() {
    if (!mounted) return;

    const existing = window.localStorage.getItem(STORAGE_KEY);
    const parsed = existing ? (JSON.parse(existing) as unknown[]) : [];

    const nextEntry = {
      type,
      locale,
      submittedAt: new Date().toISOString(),
      data: form,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([nextEntry, ...parsed]));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveSubmission();
    setSubmitted(true);
    setForm(initialState);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          resetForm();
        }
      }}
    >
      <DialogTrigger asChild>
        <Button
          className={triggerClassName}
          size={triggerSize}
          variant={triggerVariant}
        >
          {triggerIcon}
          {triggerLabel ?? content.triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[88vh] overflow-y-auto">
        {submitted ? (
          <div className="flex flex-col items-center justify-center gap-4 py-8 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="size-8" />
            </div>
            <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">
              {content.badge}
            </Badge>
            <h3 className="text-2xl font-semibold text-slate-950">
              {content.successTitle}
            </h3>
            <p className="max-w-md text-sm leading-6 text-slate-600">
              {content.successDescription}
            </p>
            <Button onClick={resetForm}>{content.resetLabel}</Button>
          </div>
        ) : (
          <>
            <DialogHeader className="pr-10">
              <Badge className="w-fit">{content.badge}</Badge>
              <DialogTitle>{content.title}</DialogTitle>
              <DialogDescription>{content.description}</DialogDescription>
            </DialogHeader>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-fullName`}>{content.fields.fullName}</Label>
                  <Input
                    id={`${prefix}-fullName`}
                    placeholder={content.placeholders.fullName}
                    required
                    value={form.fullName}
                    onChange={(event) => updateField("fullName", event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-mobile`}>{content.fields.mobile}</Label>
                  <Input
                    id={`${prefix}-mobile`}
                    placeholder={content.placeholders.mobile}
                    required
                    value={form.mobile}
                    onChange={(event) => updateField("mobile", event.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-email`}>{content.fields.email}</Label>
                  <Input
                    id={`${prefix}-email`}
                    placeholder={content.placeholders.email}
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) => updateField("email", event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-role`}>{content.fields.role}</Label>
                  <Select
                    id={`${prefix}-role`}
                    required
                    value={form.role}
                    onChange={(event) => updateField("role", event.target.value)}
                  >
                    <option value="">{content.selectPlaceholder}</option>
                    {content.options.roles.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-organization`}>
                    {content.fields.organization}
                  </Label>
                  <Input
                    id={`${prefix}-organization`}
                    placeholder={content.placeholders.organization}
                    required
                    value={form.organization}
                    onChange={(event) => updateField("organization", event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-interest`}>{content.fields.interest}</Label>
                  <Select
                    id={`${prefix}-interest`}
                    required
                    value={form.interest}
                    onChange={(event) => updateField("interest", event.target.value)}
                  >
                    <option value="">{content.selectPlaceholder}</option>
                    {content.options.interests.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-state`}>{content.fields.state}</Label>
                  <Input
                    id={`${prefix}-state`}
                    placeholder={content.placeholders.state}
                    required
                    value={form.state}
                    onChange={(event) => updateField("state", event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-constituency`}>
                    {content.fields.constituency}
                  </Label>
                  <Input
                    id={`${prefix}-constituency`}
                    placeholder={content.placeholders.constituency}
                    value={form.constituency}
                    onChange={(event) => updateField("constituency", event.target.value)}
                  />
                </div>
              </div>

              {(type === "suggestion_complaint" || type === "contact") && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor={`${prefix}-requestType`}>
                      {content.fields.requestType}
                    </Label>
                    <Select
                      id={`${prefix}-requestType`}
                      required
                      value={form.requestType}
                      onChange={(event) => updateField("requestType", event.target.value)}
                    >
                      <option value="">{content.selectPlaceholder}</option>
                      {content.options.requestTypes.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`${prefix}-category`}>{content.fields.category}</Label>
                    <Select
                      id={`${prefix}-category`}
                      required
                      value={form.category}
                      onChange={(event) => updateField("category", event.target.value)}
                    >
                      <option value="">{content.selectPlaceholder}</option>
                      {content.options.categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`${prefix}-preferredTime`}>
                    {content.fields.preferredTime}
                  </Label>
                  <Select
                    id={`${prefix}-preferredTime`}
                    value={form.preferredTime}
                    onChange={(event) => updateField("preferredTime", event.target.value)}
                  >
                    <option value="">{content.selectPlaceholder}</option>
                    {content.options.preferredTimes.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`${prefix}-message`}>{content.fields.message}</Label>
                <Textarea
                  id={`${prefix}-message`}
                  placeholder={content.placeholders.message}
                  required
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <Button type="submit">{content.submitLabel}</Button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
