import { beforeEach, describe, expect, it, vi } from "vitest";
import { addBerry } from "@/features/add/actions/add-berry";
import { isBerryNameTaken } from "@/features/add/api/berry-name";
import { initialAddBerryState } from "@/features/add/utils/add-berry-form";

vi.mock("@/features/add/api/berry-name", () => ({
  isBerryNameTaken: vi.fn(),
}));

const nameTaken = vi.mocked(isBerryNameTaken);

/** Built the way the browser posts the form: an unpicked radio group is left out. */
function toFormData(entries: [string, string][]) {
  const formData = new FormData();
  for (const [key, value] of entries) {
    formData.append(key, value);
  }
  return formData;
}

const validEntries: [string, string][] = [
  ["name", "Dewdrop Berry"],
  ["firmness", "soft"],
  ["size", "32"],
  ["growthTime", "4"],
  ["maxHarvest", "5"],
  ["trigger", "hp-below-half"],
  ["effect", "Restores 20 HP and cures sleep."],
  ["flavors.spicy", "0"],
  ["flavors.dry", "10"],
  ["flavors.sweet", "20"],
  ["flavors.bitter", "0"],
  ["flavors.sour", "5"],
  ["naturalGift.type", "water"],
  ["naturalGift.power", "70"],
];

const withEntries = (overrides: Record<string, string | null>) =>
  toFormData(
    validEntries
      .map(([key, value]): [string, string | null] => [
        key,
        key in overrides ? (overrides[key] ?? null) : value,
      ])
      .filter((entry): entry is [string, string] => entry[1] !== null),
  );

describe("addBerry", () => {
  beforeEach(() => {
    nameTaken.mockReset().mockResolvedValue(false);
  });

  it("decodes the FormData and returns the new berry when every check passes", async () => {
    const state = await addBerry(
      initialAddBerryState,
      toFormData(validEntries),
    );

    expect(nameTaken).toHaveBeenCalledWith("dewdrop");
    expect(state).toMatchObject({
      status: "added",
      berry: {
        name: "Dewdrop Berry",
        firmness: "Soft",
        size: 32,
        dominantFlavors: ["Sweet"],
        naturalGift: { type: "Water", power: 70 },
      },
    });
  });

  it("returns field errors and the submitted values when the input is invalid", async () => {
    const state = await addBerry(
      initialAddBerryState,
      withEntries({ name: "", firmness: null, size: "0", "flavors.dry": "" }),
    );

    expect(nameTaken).not.toHaveBeenCalled();
    expect(state.status).toBe("invalid");
    if (state.status !== "invalid") return;
    expect(state.formState.errorMap.onServer).toEqual({
      fields: {
        name: "Enter a name.",
        firmness: "Pick a firmness.",
        size: "Use 1 to 500.",
        "flavors.dry": "Use 0 to 40.",
      },
    });
    expect(state.formState.values).toMatchObject({
      name: "",
      size: 0,
      flavors: { dry: null, sweet: 20 },
      naturalGift: { type: "water", power: 70 },
    });
  });

  it("rejects a name PokeAPI already has", async () => {
    nameTaken.mockResolvedValue(true);

    const state = await addBerry(
      initialAddBerryState,
      withEntries({ name: "cheri" }),
    );

    expect(nameTaken).toHaveBeenCalledWith("cheri");
    expect(state).toMatchObject({
      status: "invalid",
      formState: {
        errorMap: {
          onServer: { fields: { name: "There's already a Cheri Berry." } },
        },
      },
    });
  });

  it("returns a form error when PokeAPI can't be reached", async () => {
    nameTaken.mockRejectedValue(new Error("network down"));

    const state = await addBerry(
      initialAddBerryState,
      toFormData(validEntries),
    );

    expect(state).toMatchObject({
      status: "invalid",
      formState: {
        errorMap: {
          onServer: {
            form: "Couldn't check the name against the berry list. Try again.",
          },
        },
      },
    });
  });
});
