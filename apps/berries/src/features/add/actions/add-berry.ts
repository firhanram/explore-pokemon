"use server";

import {
  type FormValidationError,
  toFormValidationError,
} from "@repo/form/form-errors";
import {
  createServerValidate,
  ServerValidateError,
} from "@tanstack/react-form-nextjs";
import { isBerryNameTaken } from "@/features/add/api/berry-name";
import type { AddBerryState } from "@/features/add/types/add-berry";
import {
  addBerryFormDataInfo,
  addBerryFormOptions,
  toNewBerry,
} from "@/features/add/utils/add-berry-form";
import { addBerrySchema } from "@/features/add/utils/add-berry-schema";
import { formatName, toBerrySlug } from "@/shared/utils/berry";

const serverValidate = createServerValidate({
  ...addBerryFormOptions,
  onServerValidate: async ({
    value,
  }): Promise<FormValidationError | undefined> => {
    const result = addBerrySchema.safeParse(value);
    if (!result.success) {
      return toFormValidationError(result.error.issues);
    }

    const slug = toBerrySlug(result.data.name);
    try {
      if (await isBerryNameTaken(slug)) {
        return {
          fields: { name: `There's already a ${formatName(slug)} Berry.` },
        };
      }
    } catch {
      return {
        form: "Couldn't check the name against the berry list. Try again.",
        fields: {},
      };
    }
    return undefined;
  },
});

export async function addBerry(
  _previous: AddBerryState,
  formData: FormData,
): Promise<AddBerryState> {
  try {
    const values = await serverValidate(formData, addBerryFormDataInfo);
    return { status: "added", berry: toNewBerry(addBerrySchema.parse(values)) };
  } catch (error) {
    if (error instanceof ServerValidateError) {
      return { status: "invalid", formState: error.formState };
    }
    throw error;
  }
}
