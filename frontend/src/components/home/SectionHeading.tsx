import { ArrowRight } from "lucide-react";

type Props = { title: string; text: string; action?: string; onAction?: () => void };

export default function SectionHeading({ title, text, action, onAction }: Props) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
        <p role="status" className="mt-1 text-sm text-gray-600">{text}</p>
      </div>
      {action && (
        <button type="button" onClick={onAction} className="flex shrink-0 cursor-pointer items-center gap-1 py-1 text-sm font-semibold text-brand hover:underline">
          {action} <ArrowRight aria-hidden className="size-4" />
        </button>
      )}
    </div>
  );
}
