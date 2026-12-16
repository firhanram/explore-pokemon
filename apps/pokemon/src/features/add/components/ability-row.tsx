import { Check, X } from "lucide-react";
import type { ReactNode } from "react";

type AbilityRowProps = {
  number: number;
  nameInput: ReactNode;
  hiddenToggle: ReactNode;
  onRemove?: () => void;
};

export function AbilityRow({
  number,
  nameInput,
  hiddenToggle,
  onRemove,
}: AbilityRowProps) {
  return (
    <div className="flex items-start gap-4">
      <div className="min-w-0 flex-1">{nameInput}</div>
      <div className="flex shrink-0 items-center gap-4 pt-[25px]">
        {hiddenToggle}
        {onRemove ? (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ability ${number}`}
            className="flex size-10 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-surface hover:text-text-primary"
          >
            <X aria-hidden className="size-4" />
          </button>
        ) : (
          <span aria-hidden className="size-10" />
        )}
      </div>
    </div>
  );
}

type HiddenCheckboxProps = {
  number: number;
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  onBlur: () => void;
};

export function HiddenCheckbox({
  number,
  name,
  checked,
  onChange,
  onBlur,
}: HiddenCheckboxProps) {
  return (
    <label className="flex h-10 w-18 cursor-pointer items-center gap-2 text-sm text-text-primary">
      <span className="relative flex size-4 items-center justify-center">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          onBlur={onBlur}
          className="peer size-4 cursor-pointer appearance-none rounded-[4px] border border-text-tertiary bg-bg transition-colors checked:border-text-primary checked:bg-text-primary focus-visible:outline-2 focus-visible:outline-text-primary focus-visible:outline-offset-2"
        />
        <Check
          aria-hidden
          strokeWidth={3}
          className="pointer-events-none absolute size-3 text-text-inverse opacity-0 peer-checked:opacity-100"
        />
      </span>
      Hidden
      <span className="sr-only">ability {number}</span>
    </label>
  );
}
