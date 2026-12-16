import { useId } from "react";
import type { PokemonType } from "@/features/add/types/add-pokemon";

type TypePickerProps = {
  name: string;
  options: { value: PokemonType; label: string }[];
  value: PokemonType[];
  max: number;
  isPickable: (type: PokemonType) => boolean;
  onToggle: (type: PokemonType) => void;
  onBlur: () => void;
  error?: string;
};

const CHIPS_PER_ROW = 6;

/** Checkboxes styled as chips, so the choice still posts without JavaScript. */
export function TypePicker({
  name,
  options,
  value,
  max,
  isPickable,
  onToggle,
  onBlur,
  error,
}: TypePickerProps) {
  const messageId = useId();
  const rows = Array.from(
    { length: Math.ceil(options.length / CHIPS_PER_ROW) },
    (_, index) =>
      options.slice(index * CHIPS_PER_ROW, (index + 1) * CHIPS_PER_ROW),
  );

  return (
    <fieldset
      aria-describedby={messageId}
      aria-invalid={error ? true : undefined}
      className="flex flex-col gap-4"
    >
      <legend className="sr-only">Types</legend>
      <div className="flex flex-col gap-2">
        {rows.map((row) => (
          <div key={row[0]?.value} className="flex flex-wrap gap-2">
            {row.map((option) => (
              <label
                key={option.value}
                className="cursor-pointer rounded-full border border-border bg-bg px-3.5 py-[5px] font-medium text-sm text-text-secondary leading-[17px] transition-colors hover:border-text-tertiary has-checked:border-text-primary has-checked:bg-text-primary has-checked:text-text-inverse has-disabled:cursor-not-allowed has-disabled:text-text-tertiary has-disabled:hover:border-border has-focus-visible:outline-2 has-focus-visible:outline-text-primary has-focus-visible:outline-offset-2"
              >
                <input
                  type="checkbox"
                  name={name}
                  value={option.value}
                  checked={value.includes(option.value)}
                  disabled={!isPickable(option.value)}
                  onChange={() => onToggle(option.value)}
                  onBlur={onBlur}
                  className="sr-only"
                />
                {option.label}
              </label>
            ))}
          </div>
        ))}
      </div>
      <p
        id={messageId}
        className={`text-xs ${error ? "text-danger" : "text-text-tertiary"}`}
      >
        {error ?? `${value.length} of ${max} selected`}
      </p>
    </fieldset>
  );
}
