"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { CircleAlert, CircleCheck, Eye, EyeOff, type LucideIcon } from "lucide-react";

type Props = ComponentProps<"input"> & {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  valid?: boolean;
  hint?: string;
  showPassword?: boolean; // set both to share one show/hide state between fields
  onToggleShow?: () => void;
  children?: ReactNode;
};

const styles = {
  error: { input: "border-red-600 bg-red-50/60 focus:ring-red-600/20", icon: "text-red-600" },
  valid: { input: "border-green-600 bg-green-50/60 focus:ring-green-600/20", icon: "text-green-700" },
  idle: { input: "border-gray-300 bg-white focus:border-brand focus:ring-brand/20", icon: "text-gray-500" },
};

// Label + input + error message. The box turns green when valid and red when not. Password fields also get a show/hide button.
export default function FormField({ id, label, icon: Icon, error, valid = false, hint, showPassword, onToggleShow, type = "text", children, ...input }: Props) {
  const [ownShow, setOwnShow] = useState(false);
  const show = showPassword ?? ownShow;
  const isPassword = type === "password";
  const message = error ?? hint;
  const status = error ? "error" : valid ? "valid" : "idle";
  const StatusIcon = error ? CircleAlert : CircleCheck;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label} <span aria-hidden className="text-red-600">*</span>
      </label>
      <div className="relative mt-1.5">
        <Icon aria-hidden className={`pointer-events-none absolute left-3.5 top-3.5 size-5 transition-colors ${styles[status].icon}`} />
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={message ? `${id}-message` : undefined}
          className={`h-12 w-full rounded-xl border pl-11 outline-none transition-colors placeholder:text-gray-500 focus:ring-2 ${
            isPassword ? "pr-20" : "pr-11"
          } ${styles[status].input}`}
          {...input}
        />
        {status !== "idle" && (
          <StatusIcon aria-hidden className={`pointer-events-none absolute top-3.5 size-5 ${isPassword ? "right-12" : "right-3.5"} ${styles[status].icon}`} />
        )}
        {isPassword && (
          <button
            type="button"
            aria-label={`${show ? "Hide" : "Show"} ${label.toLowerCase()}`}
            onClick={onToggleShow ?? (() => setOwnShow(!ownShow))}
            className="absolute inset-y-0 right-0 cursor-pointer rounded-xl px-3.5 text-gray-600 hover:text-brand"
          >
            {show ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
          </button>
        )}
      </div>
      {children}
      {message && (
        <p id={`${id}-message`} role={error ? "alert" : undefined} className={`mt-1.5 text-sm ${error ? "text-red-700" : "text-gray-500"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
