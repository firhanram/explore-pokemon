"use server";

import {
  type FormValidationError,
  toFormValidationError,
} from "@repo/form/form-errors";
import {
  createServerValidate,
  ServerValidateError,
} from "@tanstack/react-form-nextjs";
import { updateTag } from "next/cache";
import { isPokemonNameTaken } from "@/features/add/api/pokemon-name";
import type { AddPokemonState } from "@/features/add/types/add-pokemon";
import {
  addPokemonFormDataInfo,
  addPokemonFormOptions,
  toNewPokemon,
} from "@/features/add/utils/add-pokemon-form";
import { addPokemonSchema } from "@/features/add/utils/add-pokemon-schema";
import {
  CUSTOM_POKEMON_TAG,
  isCustomPokemonSlugTaken,
} from "@/shared/api/custom-pokemon";
import { saveCustomPokemon } from "@/shared/api/custom-pokemon-file";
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
    const slug = toPokemonSlug(name);
    if (await isCustomPokemonSlugTaken(slug)) {
      return { fields: { name: `${name} is already in your library.` } };
    }
    try {
      if (await isPokemonNameTaken(slug)) {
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
    const pokemon = toNewPokemon(addPokemonSchema.parse(values));
    const { totalStats: _, ...stored } = pokemon;
    await saveCustomPokemon({ ...stored, createdAt: new Date().toISOString() });
    updateTag(CUSTOM_POKEMON_TAG);
    return { status: "added", pokemon };
  } catch (error) {
    if (error instanceof ServerValidateError) {
      return { status: "invalid", formState: error.formState };
    }
    throw error;
  }
}
