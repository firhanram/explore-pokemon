import { describe, expect, it } from "vitest";
import {
  countFieldErrors,
  getFieldError,
  getSaveAlert,
  toFieldName,
  toFormValidationError,
} from "./form-errors";

describe("toFieldName", () => {
  it.each([
    [["name"], "name"],
    [["stats", "hp"], "stats.hp"],
    [["abilities", 1, "name"], "abilities[1].name"],
    [["types", 0], "types[0]"],
  ])("names %j as %j", (path, expected) => {
    expect(toFieldName(path)).toBe(expected);
  });
});

describe("toFormValidationError", () => {
  it("keeps the first message per field and drops form-level issues", () => {
    expect(
      toFormValidationError([
        { path: ["name"], message: "Enter a name." },
        { path: ["name"], message: "Use 24 characters or fewer." },
        { path: ["stats", "hp"], message: "Too high." },
        { path: [], message: "Something is off." },
      ]),
    ).toEqual({
      fields: { name: "Enter a name.", "stats.hp": "Too high." },
    });
  });
});

describe("getFieldError", () => {
  const issue = { message: "Enter a name." };

  it("hides client errors until the field is touched", () => {
    expect(
      getFieldError({ isTouched: false, errors: [issue], errorMap: {} }),
    ).toBeUndefined();
    expect(
      getFieldError({ isTouched: true, errors: [issue], errorMap: {} }),
    ).toBe("Enter a name.");
  });

  it("always shows a server error", () => {
    expect(
      getFieldError({
        isTouched: false,
        errors: [],
        errorMap: { onServer: "Pikachu is already a Pokémon." },
      }),
    ).toBe("Pikachu is already a Pokémon.");
  });
});

describe("countFieldErrors", () => {
  it("counts only fields with a visible error", () => {
    expect(
      countFieldErrors({
        name: { isTouched: true, errors: ["Enter a name."], errorMap: {} },
        types: { isTouched: false, errors: ["Pick one."], errorMap: {} },
        "stats.hp": { isTouched: true, errors: [], errorMap: {} },
        "stats.speed": undefined,
      }),
    ).toBe(1);
  });
});

describe("getSaveAlert", () => {
  it("prefers a server problem over the field count", () => {
    expect(
      getSaveAlert({
        subject: "berry",
        formError: "Try again.",
        invalidFieldCount: 2,
      }),
    ).toEqual({ title: "Couldn't save berry", description: "Try again." });
  });

  it("says how many fields need fixing", () => {
    const descriptionFor = (invalidFieldCount: number) =>
      getSaveAlert({
        subject: "berry",
        formError: undefined,
        invalidFieldCount,
      })?.description;
    expect(descriptionFor(1)).toBe("Fix the 1 field below, then save again.");
    expect(descriptionFor(2)).toBe("Fix the 2 fields below, then save again.");
  });

  it("shows nothing when the form is valid", () => {
    expect(
      getSaveAlert({
        subject: "berry",
        formError: undefined,
        invalidFieldCount: 0,
      }),
    ).toBeNull();
  });
});
