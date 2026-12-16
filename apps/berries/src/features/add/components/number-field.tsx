import { FormField, getHintId } from "@repo/ui/form-field";
import { Input } from "@repo/ui/input";
import { toNumberValue } from "@/features/add/utils/add-berry-form";

type NumberFieldProps = {
  id: string;
  name: string;
  label: string;
  hint?: string;
  value: number | null;
  min: number;
  max: number;
  onChange: (value: number | null) => void;
  onBlur: () => void;
  error?: string;
};

export function NumberField({
  id,
  name,
  label,
  hint,
  value,
  min,
  max,
  onChange,
  onBlur,
  error,
}: NumberFieldProps) {
  const visibleHint = error ? undefined : hint;

  return (
    <FormField id={id} label={label} hint={visibleHint}>
      <Input
        id={id}
        name={name}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={1}
        value={value ?? ""}
        onChange={(event) =>
          onChange(toNumberValue(event.target.valueAsNumber))
        }
        onBlur={onBlur}
        error={error}
        aria-describedby={visibleHint ? getHintId(id) : undefined}
        className="[-moz-appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
    </FormField>
  );
}
