"use client";

import { getFieldError } from "@repo/form/form-errors";
import { Alert } from "@repo/ui/alert";
import { Button, buttonClassName } from "@repo/ui/button";
import { FormField } from "@repo/ui/form-field";
import { FormSection } from "@repo/ui/form-section";
import { Input } from "@repo/ui/input";
import { Select } from "@repo/ui/select";
import { StatInput } from "@repo/ui/stat-input";
import { Textarea } from "@repo/ui/textarea";
import { CircleAlert } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { AddedBerry } from "@/features/add/components/added-berry";
import { FirmnessPicker } from "@/features/add/components/firmness-picker";
import { NumberField } from "@/features/add/components/number-field";
import { useAddBerryForm } from "@/features/add/hooks/use-add-berry-form";
import {
  firmnessOptions,
  getFlavorFieldName,
  naturalGiftTypeOptions,
  triggerOptions,
} from "@/features/add/utils/add-berry-form";
import {
  BERRY_FLAVORS,
  BERRY_NAME_MAX_LENGTH,
  EFFECT_MAX_LENGTH,
  FLAVOR_POTENCY_RANGE,
  GROWTH_TIME_RANGE,
  MAX_HARVEST_RANGE,
  NATURAL_GIFT_POWER_RANGE,
  SIZE_RANGE,
} from "@/features/add/utils/add-berry-schema";
import { MAX_FLAVOR_POTENCY } from "@/shared/utils/berry";

const fieldId = (name: string) => `add-berry-${name}`;

/**
 * Next.js keeps a page you leave mounted but hidden, so its state would
 * survive navigation. Hiding it remounts the form, so every visit starts empty.
 */
export function AddBerryForm() {
  const [draftKey, setDraftKey] = useState(0);

  useLayoutEffect(() => () => setDraftKey((key) => key + 1), []);

  return <AddBerryFormFields key={draftKey} />;
}

function AddBerryFormFields() {
  const { form, formAction, handleSubmit, isPending, saveAlert, addedBerry } =
    useAddBerryForm();

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="flex w-full max-w-232 flex-col pb-20"
    >
      <div aria-live="polite" className="empty:hidden pb-6">
        {saveAlert ? (
          <Alert
            icon={<CircleAlert aria-hidden className="text-danger" />}
            title={saveAlert.title}
          >
            {saveAlert.description}
          </Alert>
        ) : (
          addedBerry && <AddedBerry berry={addedBerry} />
        )}
      </div>

      <FormSection title="Basics" description="Name, size and how it grows.">
        <form.Field name="name">
          {(field) => (
            <FormField id={fieldId(field.name)} label="Name">
              <Input
                id={fieldId(field.name)}
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                error={getFieldError(field.state.meta)}
                maxLength={BERRY_NAME_MAX_LENGTH}
                autoComplete="off"
                spellCheck={false}
                placeholder="Berry name"
              />
            </FormField>
          )}
        </form.Field>

        <form.Field name="firmness">
          {(field) => (
            <FirmnessPicker
              name={field.name}
              options={firmnessOptions}
              value={field.state.value}
              onChange={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field.state.meta)}
            />
          )}
        </form.Field>

        <div className="grid items-start gap-4 sm:grid-cols-3">
          <form.Field name="size">
            {(field) => (
              <NumberField
                id={fieldId(field.name)}
                name={field.name}
                label="Size (mm)"
                value={field.state.value}
                {...SIZE_RANGE}
                onChange={field.handleChange}
                onBlur={field.handleBlur}
                error={getFieldError(field.state.meta)}
              />
            )}
          </form.Field>
          <form.Field name="growthTime">
            {(field) => (
              <NumberField
                id={fieldId(field.name)}
                name={field.name}
                label="Growth time (h)"
                hint="Per growth stage"
                value={field.state.value}
                {...GROWTH_TIME_RANGE}
                onChange={field.handleChange}
                onBlur={field.handleBlur}
                error={getFieldError(field.state.meta)}
              />
            )}
          </form.Field>
          <form.Field name="maxHarvest">
            {(field) => (
              <NumberField
                id={fieldId(field.name)}
                name={field.name}
                label="Max harvest"
                value={field.state.value}
                {...MAX_HARVEST_RANGE}
                onChange={field.handleChange}
                onBlur={field.handleBlur}
                error={getFieldError(field.state.meta)}
              />
            )}
          </form.Field>
        </div>
      </FormSection>

      <FormSection
        title="Effect"
        description="What happens when a Pokémon holds or eats it."
      >
        <form.Field name="trigger">
          {(field) => (
            <FormField id={fieldId(field.name)} label="Trigger">
              <Select
                id={fieldId(field.name)}
                name={field.name}
                options={triggerOptions}
                placeholder="Pick a trigger"
                value={field.state.value}
                onChange={(event) =>
                  field.handleChange(
                    event.target.value as typeof field.state.value,
                  )
                }
                onBlur={field.handleBlur}
                error={getFieldError(field.state.meta)}
              />
            </FormField>
          )}
        </form.Field>
        <form.Field name="effect">
          {(field) => (
            <FormField id={fieldId(field.name)} label="Effect">
              <Textarea
                id={fieldId(field.name)}
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                error={getFieldError(field.state.meta)}
                maxLength={EFFECT_MAX_LENGTH}
                placeholder="Restores 20 HP and cures sleep."
              />
            </FormField>
          )}
        </form.Field>
      </FormSection>

      <FormSection
        title="Flavors"
        description={`Potency from 0 to ${MAX_FLAVOR_POTENCY}. The highest becomes the main flavor.`}
      >
        <div className="flex flex-col gap-3">
          {BERRY_FLAVORS.map(({ key, label }) => (
            <form.Field key={key} name={getFlavorFieldName(key)}>
              {(field) => (
                <StatInput
                  id={fieldId(field.name)}
                  name={field.name}
                  label={label}
                  value={field.state.value}
                  {...FLAVOR_POTENCY_RANGE}
                  onChange={field.handleChange}
                  onBlur={field.handleBlur}
                  error={getFieldError(field.state.meta)}
                />
              )}
            </form.Field>
          ))}
        </div>
      </FormSection>

      <FormSection
        title="Natural Gift"
        description="The attack this berry turns into with the move Natural Gift."
      >
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <form.Field name="naturalGift.type">
            {(field) => (
              <FormField id={fieldId(field.name)} label="Type">
                <Select
                  id={fieldId(field.name)}
                  name={field.name}
                  options={naturalGiftTypeOptions}
                  placeholder="Pick a type"
                  value={field.state.value}
                  onChange={(event) =>
                    field.handleChange(
                      event.target.value as typeof field.state.value,
                    )
                  }
                  onBlur={field.handleBlur}
                  error={getFieldError(field.state.meta)}
                />
              </FormField>
            )}
          </form.Field>
          <form.Field name="naturalGift.power">
            {(field) => (
              <NumberField
                id={fieldId(field.name)}
                name={field.name}
                label="Power"
                value={field.state.value}
                {...NATURAL_GIFT_POWER_RANGE}
                onChange={field.handleChange}
                onBlur={field.handleBlur}
                error={getFieldError(field.state.meta)}
              />
            )}
          </form.Field>
        </div>
      </FormSection>

      <footer className="flex justify-end gap-3 border-border border-t pt-6">
        <Link href="/" className={buttonClassName("secondary")}>
          Cancel
        </Link>
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button type="submit" disabled={isSubmitting || isPending}>
              {isPending ? "Saving…" : "Save berry"}
            </Button>
          )}
        </form.Subscribe>
      </footer>
    </form>
  );
}
