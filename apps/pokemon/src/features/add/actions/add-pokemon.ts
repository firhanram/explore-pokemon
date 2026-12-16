"use server";

import {
  type FormValidationError,
  toFormValidationError,
} from "@repo/form/form-errors";
import {
  createServerValidate,
  ServerValidateError,
} from "@tanstack/react-form-nextjs";
import { isPokemonNameTaken } from "@/features/add/api/pokemon-name";
import type { AddPokemonState } from "@/features/add/types/add-pokemon";
import {
  addPokemonFormDataInfo,
  addPokemonFormOptions,
  toNewPokemon,
} from "@/features/add/utils/add-pokemon-form";
import { addPokemonSchema } from "@/features/add/utils/add-pokemon-schema";
import { toPokemonSlug } from "@/shared/utils/pokemon";

const serverValidate = createServerValidate({
  ...addPokemonFormOptions,
  onServerValidate: async ({
    value,
  }): Promise<FormValidationError | undefined> => {
    const result = addPokemonSchema.safeParse(value);
    if (!result.success) {
      return toFormValidationError(result.error.issues);
    }

    const { name } = result.data;
    try {
      if (await isPokemonNameTaken(toPokemonSlug(name))) {
        return { fields: { name: `${name} is already a Pokémon.` } };
      }
    } catch {
      return {
        form: "Couldn't check the name against the Pokédex. Try again.",
        fields: {},
      };
    }
    return undefined;
  },
});

export async function addPokemon(
  _previous: AddPokemonState,
  formData: FormData,
): Promise<AddPokemonState> {
  try {
    const values = await serverValidate(formData, addPokemonFormDataInfo);
    return {
      status: "added",
      pokemon: toNewPokemon(addPokemonSchema.parse(values)),
    };
  } catch (error) {
    if (error instanceof ServerValidateError) {
      return { status: "invalid", formState: error.formState };
    }
    throw error;
  }
}
