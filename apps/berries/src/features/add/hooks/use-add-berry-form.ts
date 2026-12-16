"use client";

import { countFieldErrors, getSaveAlert } from "@repo/form/form-errors";
import {
  mergeForm,
  useForm,
  useSelector,
  useTransform,
} from "@tanstack/react-form-nextjs";
import {
  type SyntheticEvent,
  startTransition,
  useActionState,
  useEffect,
} from "react";
import { addBerry } from "@/features/add/actions/add-berry";
import {
  addBerryFormOptions,
  initialAddBerryState,
} from "@/features/add/utils/add-berry-form";
import { addBerrySchema } from "@/features/add/utils/add-berry-schema";

type SubmitMeta = { formData?: FormData };

/**
 * Validates in the browser before anything is sent, then posts the native
 * FormData to the server action, whose errors are merged back into the form.
 * Without JavaScript the form still posts straight to the action.
 */
export function useAddBerryForm() {
  const [state, formAction, isPending] = useActionState(
    addBerry,
    initialAddBerryState,
  );

  const form = useForm({
    ...addBerryFormOptions,
    validators: { onChange: addBerrySchema },
    listeners: {
      onChange: ({ fieldApi }) => {
        if (fieldApi.state.meta.errorMap.onServer === undefined) {
          return;
        }
        fieldApi.setMeta((meta) => ({
          ...meta,
          errorMap: { ...meta.errorMap, onServer: undefined },
        }));
      },
    },
    onSubmitMeta: {} as SubmitMeta,
    onSubmit: ({ meta }) => {
      const { formData } = meta;
      if (formData) {
        startTransition(() => formAction(formData));
      }
    },
    transform: useTransform(
      (baseForm) =>
        state.status === "invalid"
          ? mergeForm(baseForm, state.formState)
          : baseForm,
      [state],
    ),
  });

  useEffect(() => {
    if (state.status === "added") {
      form.reset();
    }
  }, [state, form]);

  const saveAlert = useSelector(form.store, (formState) => {
    const formError = formState.errorMap.onServer;
    const wasSubmitted =
      formState.submissionAttempts > 0 || state.status === "invalid";
    if (!wasSubmitted) {
      return null;
    }
    return getSaveAlert({
      subject: "berry",
      formError: typeof formError === "string" ? formError : undefined,
      invalidFieldCount: countFieldErrors(formState.fieldMeta),
    });
  });

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();
    form.handleSubmit({ formData: new FormData(event.currentTarget) });
  };

  return {
    form,
    formAction,
    handleSubmit,
    isPending,
    saveAlert,
    addedBerry: state.status === "added" ? state.berry : null,
  };
}
