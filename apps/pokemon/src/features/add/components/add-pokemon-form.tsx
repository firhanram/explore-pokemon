"use client";

import { getFieldError } from "@repo/form/form-errors";
import { Alert } from "@repo/ui/alert";
import { Button, buttonClassName } from "@repo/ui/button";
import { FormField } from "@repo/ui/form-field";
import { FormSection } from "@repo/ui/form-section";
import { Input } from "@repo/ui/input";
import { StatInput } from "@repo/ui/stat-input";
import { CircleAlert, Plus } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import {
  AbilityRow,
  HiddenCheckbox,
} from "@/features/add/components/ability-row";
import { AddedPokemon } from "@/features/add/components/added-pokemon";
import { TypePicker } from "@/features/add/components/type-picker";
import { useAddPokemonForm } from "@/features/add/hooks/use-add-pokemon-form";
import {
  canPickType,
  emptyAbility,
  getStatFieldName,
  pokemonTypeOptions,
  sumStats,
  toggleType,
} from "@/features/add/utils/add-pokemon-form";
import {
  MAX_ABILITIES,
  MAX_TYPES,
  POKEMON_STATS,
} from "@/features/add/utils/add-pokemon-schema";
import { MAX_BASE_STAT } from "@/shared/utils/pokemon";

const fieldId = (name: string) => `add-pokemon-${name}`;

/**
 * Next.js keeps a page you leave mounted but hidden, so its state would
 * survive navigation. Hiding it remounts the form, so every visit starts empty.
 */
export function AddPokemonForm() {
  const [draftKey, setDraftKey] = useState(0);

  const resetDraft = () => setDraftKey((key) => key + 1);

  useLayoutEffect(() => () => setDraftKey((key) => key + 1), []);

  return <AddPokemonFormFields key={draftKey} onCancel={resetDraft} />;
}

function AddPokemonFormFields({ onCancel }: { onCancel: () => void }) {
  const { form, formAction, handleSubmit, isPending, saveAlert, addedPokemon } =
    useAddPokemonForm();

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
          addedPokemon && <AddedPokemon pokemon={addedPokemon} />
        )}
      </div>

      <FormSection
        title="Name"
        description="Shown on the card and the detail page."
      >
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
                autoComplete="off"
                spellCheck={false}
                placeholder="Pokémon name"
              />
            </FormField>
          )}
        </form.Field>
      </FormSection>

      <FormSection
        title="Types"
        description="Pick one or two. Types decide its weaknesses."
      >
        <form.Field name="types">
          {(field) => (
            <TypePicker
              name={field.name}
              options={pokemonTypeOptions}
              value={field.state.value}
              max={MAX_TYPES}
              isPickable={(type) => canPickType(field.state.value, type)}
              onToggle={(type) =>
                field.handleChange(toggleType(field.state.value, type))
              }
              onBlur={field.handleBlur}
              error={getFieldError(field.state.meta)}
            />
          )}
        </form.Field>
      </FormSection>

      <FormSection
        title="Abilities"
        description="Up to three. Tick Hidden for any ability that should be rare."
      >
        <form.Field name="abilities" mode="array">
          {(abilitiesField) => (
            <>
              {abilitiesField.state.value.map((_, index) => {
                const number = index + 1;
                return (
                  <AbilityRow
                    // biome-ignore lint/suspicious/noArrayIndexKey: TanStack array fields are addressed by index
                    key={index}
                    number={number}
                    onRemove={
                      index > 0
                        ? () => abilitiesField.removeValue(index)
                        : undefined
                    }
                    nameInput={
                      <form.Field name={`abilities[${index}].name`}>
                        {(field) => (
                          <FormField
                            id={fieldId(field.name)}
                            label={`Ability ${number}`}
                          >
                            <Input
                              id={fieldId(field.name)}
                              name={field.name}
                              value={field.state.value}
                              onChange={(event) =>
                                field.handleChange(event.target.value)
                              }
                              onBlur={field.handleBlur}
                              error={getFieldError(field.state.meta)}
                              autoComplete="off"
                              placeholder="Ability name"
                            />
                          </FormField>
                        )}
                      </form.Field>
                    }
                    hiddenToggle={
                      <form.Field name={`abilities[${index}].isHidden`}>
                        {(field) => (
                          <HiddenCheckbox
                            number={number}
                            name={field.name}
                            checked={field.state.value}
                            onChange={field.handleChange}
                            onBlur={field.handleBlur}
                          />
                        )}
                      </form.Field>
                    }
                  />
                );
              })}
              {abilitiesField.state.value.length < MAX_ABILITIES && (
                <button
                  type="button"
                  onClick={() => abilitiesField.pushValue(emptyAbility)}
                  className="flex w-fit items-center gap-1.5 font-medium text-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  <Plus aria-hidden className="size-3.5" />
                  Add another ability
                </button>
              )}
            </>
          )}
        </form.Field>
      </FormSection>

      <FormSection
        title="Base stats"
        description={`Values from 1 to ${MAX_BASE_STAT}. Bars update as you type.`}
      >
        <div className="flex flex-col gap-3">
          {POKEMON_STATS.map(({ key, label }) => (
            <form.Field key={key} name={getStatFieldName(key)}>
              {(field) => (
                <StatInput
                  id={fieldId(field.name)}
                  name={field.name}
                  label={label}
                  value={field.state.value}
                  min={1}
                  max={MAX_BASE_STAT}
                  onChange={field.handleChange}
                  onBlur={field.handleBlur}
                  error={getFieldError(field.state.meta)}
                />
              )}
            </form.Field>
          ))}
          <form.Subscribe selector={(state) => sumStats(state.values.stats)}>
            {(total) => (
              <div className="flex gap-4 border-border border-t pt-3 font-semibold text-sm text-text-primary">
                <span className="w-18">Total</span>
                <output className="w-16 text-right font-mono">{total}</output>
              </div>
            )}
          </form.Subscribe>
        </div>
      </FormSection>

      <footer className="flex justify-end gap-3 border-border border-t pt-6">
        <Link
          href="/"
          onClick={onCancel}
          className={buttonClassName("secondary")}
        >
          Cancel
        </Link>
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button type="submit" disabled={isSubmitting || isPending}>
              {isPending ? "Saving…" : "Save Pokémon"}
            </Button>
          )}
        </form.Subscribe>
      </footer>
    </form>
  );
}
