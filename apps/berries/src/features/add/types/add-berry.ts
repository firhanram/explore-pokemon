import type { ServerFormState } from "@tanstack/react-form-nextjs";
import type {
  BERRY_FIRMNESSES,
  BERRY_FLAVORS,
  EFFECT_TRIGGERS,
  NATURAL_GIFT_TYPES,
} from "@/features/add/utils/add-berry-schema";

export type BerryFirmness = (typeof BERRY_FIRMNESSES)[number];

export type BerryFlavorKey = (typeof BERRY_FLAVORS)[number]["key"];

export type EffectTrigger = (typeof EFFECT_TRIGGERS)[number]["value"];

export type NaturalGiftType = (typeof NATURAL_GIFT_TYPES)[number];

/** Raw form state: a cleared number input is `null`, and `""` means nothing is picked. */
export type AddBerryValues = {
  name: string;
  firmness: BerryFirmness | "";
  size: number | null;
  growthTime: number | null;
  maxHarvest: number | null;
  trigger: EffectTrigger | "";
  effect: string;
  flavors: Record<BerryFlavorKey, number | null>;
  naturalGift: { type: NaturalGiftType | ""; power: number | null };
};

export type NewBerry = {
  name: string;
  slug: string;
  firmness: string;
  size: number;
  growthTime: number;
  maxHarvest: number;
  effect: { trigger: string; description: string };
  flavors: { label: string; potency: number }[];
  dominantFlavors: string[];
  naturalGift: { type: string; power: number };
};

export type AddBerryState =
  | { status: "idle" }
  | {
      status: "invalid";
      formState: ServerFormState<AddBerryValues, undefined>;
    }
  | { status: "added"; berry: NewBerry };
