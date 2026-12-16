/** A schema issue, e.g. one from zod: only its path and message are read. */
export type ValidationIssue = {
  path: PropertyKey[];
  message: string;
};

export type FormValidationError = {
  form?: string;
  fields: Record<string, string>;
};

/** Matches TanStack field names: ["abilities", 0, "name"] → "abilities[0].name". */
export function toFieldName(path: PropertyKey[]) {
  return path.reduce<string>((name, key) => {
    if (typeof key === "number") {
      return `${name}[${key}]`;
    }
    return name ? `${name}.${String(key)}` : String(key);
  }, "");
}

/** Keeps the first message per field. */
export function toFormValidationError(
  issues: ValidationIssue[],
): FormValidationError {
  const fields: Record<string, string> = {};
  for (const issue of issues) {
    const field = toFieldName(issue.path);
    if (field) {
      fields[field] ??= issue.message;
    }
  }
  return { fields };
}

export type FieldErrorMeta = {
  isTouched: boolean;
  errors: unknown[];
  errorMap: { onServer?: unknown };
};

/**
 * Server errors always show, since a no-JS submit returns them on fields the
 * user never touched; client errors wait until the field is touched.
 */
export function getFieldError({ isTouched, errors, errorMap }: FieldErrorMeta) {
  const error = errorMap.onServer ?? (isTouched ? errors[0] : undefined);
  if (typeof error === "string") {
    return error;
  }
  if (error && typeof error === "object" && "message" in error) {
    return String(error.message);
  }
  return undefined;
}

export function countFieldErrors(
  fieldMeta: Record<string, FieldErrorMeta | undefined>,
) {
  return Object.values(fieldMeta).filter(
    (meta) => meta && getFieldError(meta) !== undefined,
  ).length;
}

/**
 * The banner above a form: a server problem, or how many fields still need
 * fixing. `subject` names what is being saved, e.g. "berry".
 */
export function getSaveAlert({
  subject,
  formError,
  invalidFieldCount,
}: {
  subject: string;
  formError: string | undefined;
  invalidFieldCount: number;
}) {
  const title = `Couldn't save ${subject}`;
  if (formError) {
    return { title, description: formError };
  }
  if (invalidFieldCount > 0) {
    const fields = invalidFieldCount === 1 ? "field" : "fields";
    return {
      title,
      description: `Fix the ${invalidFieldCount} ${fields} below, then save again.`,
    };
  }
  return null;
}
