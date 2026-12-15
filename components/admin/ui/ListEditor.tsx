"use client";

import { X } from "@phosphor-icons/react";
import { adminButtonClasses } from "./AdminButton";

/** Add / edit / remove rows of any shape. Used for bullets and highlight cards. */
export function ListEditor<T>({
  items,
  onChange,
  newItem,
  renderItem,
  addLabel = "Add item",
  max,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  newItem: () => T;
  renderItem: (item: T, update: (next: T) => void) => React.ReactNode;
  addLabel?: string;
  max?: number;
}) {
  const update = (i: number, next: T) => onChange(items.map((it, j) => (j === i ? next : it)));
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-2">
          <div className="min-w-0 flex-1">{renderItem(item, (next) => update(i, next))}</div>
          <button
            type="button"
            aria-label="Remove"
            onClick={() => onChange(items.filter((_, j) => j !== i))}
            className="mt-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-subtle hover:bg-surface-2 hover:text-accent"
          >
            <X size={14} />
          </button>
        </div>
      ))}
      {(!max || items.length < max) && (
        <button
          type="button"
          onClick={() => onChange([...items, newItem()])}
          className={adminButtonClasses("secondary", "!py-2")}
        >
          {addLabel}
        </button>
      )}
    </div>
  );
}
