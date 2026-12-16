export type CustomBerry = {
  slug: string;
  name: string;
  firmness: string;
  size: number;
  growthTime: number;
  maxHarvest: number;
  effect: { trigger: string; description: string };
  flavors: { label: string; potency: number }[];
  naturalGift: { type: string; power: number };
  createdAt: string;
};
