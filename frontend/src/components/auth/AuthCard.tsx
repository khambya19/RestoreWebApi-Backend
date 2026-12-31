import type { FormEventHandler, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Props = {
  badge: string;
  title: string;
  subtitle: string;
  submitLabel: string;
  submitIcon: LucideIcon;
  onSubmit: FormEventHandler<HTMLFormElement>;
  footer: ReactNode;
  children: ReactNode;
};

// Shared frame for the login, register and forget-password forms.
export default function AuthCard({ badge, title, subtitle, submitLabel, submitIcon: SubmitIcon, onSubmit, footer, children }: Props) {
  return (
    <form noValidate onSubmit={onSubmit} className="animate-form-in rounded-2xl border border-gray-200 bg-white p-5 shadow-lg shadow-gray-900/5 motion-reduce:animate-none sm:p-8">
      <p className="inline-block rounded-full border border-teal-200 bg-teal-50 px-3 py-0.5 text-xs font-semibold text-brand">{badge}</p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      <p className="mt-2 text-gray-600">{subtitle}</p>
      <div className="mt-6 space-y-5">{children}</div>
      <button
        type="submit"
        className="mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        {submitLabel} <SubmitIcon aria-hidden className="size-4" />
      </button>
      <div className="mt-6 flex items-center gap-4 text-xs text-gray-500">
        <span className="h-px flex-1 bg-gray-200" /> OR <span className="h-px flex-1 bg-gray-200" />
      </div>
      <p className="mt-5 text-center text-sm text-gray-600">{footer}</p>
    </form>
  );
}
