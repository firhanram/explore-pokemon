import { useId } from "react";
import type { BerryFirmness } from "@/features/add/types/add-berry";

type FirmnessPickerProps = {
  name: string;
  options: { value: BerryFirmness; label: string }[];
  value: BerryFirmness | "";
  onChange: (value: BerryFirmness) => void;
  onBlur: () => void;
  error?: string;
};

/** Radio buttons styled as a segmented control, so the choice still posts without JavaScript. */
export function FirmnessPicker({
  name,
  options,
  value,
  onChange,
  onBlur,
  error,
}: FirmnessPickerProps) {
  const errorId = useId();

  return (
    <fieldset
      aria-describedby={error ? errorId : undefined}
      aria-invalid={error ? true : undefined}
      className="flex flex-col gap-2"
    >
      <legend className="pb-2 font-medium text-sm text-text-primary">
        Firmness
      </legend>
      <div
        data-invalid={error ? true : undefined}
        className="flex flex-wrap gap-1 rounded-md border border-transparent bg-surface p-1 data-invalid:border-danger sm:grid sm:grid-cols-5"
      >
        {options.map((option) => (
          <label
            key={option.value}
            className="flex flex-auto basis-[30%] cursor-pointer justify-center whitespace-nowrap rounded-sm border border-transparent px-3 py-2 font-medium text-sm text-text-secondary transition-colors hover:text-text-primary has-checked:border-border has-checked:bg-bg has-checked:font-semibold has-checked:text-text-primary has-focus-visible:outline-2 has-focus-visible:outline-text-primary has-focus-visible:outline-offset-2"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              onBlur={onBlur}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="text-danger text-xs">
          {error}
        </p>
      )}
    </fieldset>
  );
}
