import { Badge } from "@repo/ui/badge";
import { StatRow } from "@repo/ui/stat-row";
import { Cherry, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import type { CustomBerryDetail } from "@/features/detail/types/berry-detail";
import { BerrySprite } from "@/shared/components/berry-sprite";
import { MAX_FLAVOR_POTENCY } from "@/shared/utils/berry";

type BerryDetailProps = {
  berry: CustomBerryDetail;
  /** The line above the name: the berry number, or the custom notice. */
  eyebrow: ReactNode;
};

export function BerryDetail({ berry, eyebrow }: BerryDetailProps) {
  return (
    <article className="flex flex-col gap-16 pt-8 pb-20 lg:flex-row">
      <div className="flex flex-col gap-10 lg:w-110 lg:shrink-0">
        <div className="flex h-90 items-center justify-center rounded-lg bg-surface text-text-tertiary [&>svg]:size-10">
          {berry.spriteUrl ? (
            <BerrySprite src={berry.spriteUrl} size={120} priority />
          ) : (
            <Cherry aria-hidden />
          )}
        </div>
        <section className="flex flex-col gap-1">
          <h2 className="font-semibold text-lg text-text-primary">
            Properties
          </h2>
          <dl>
            {berry.properties.map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-border border-b py-3 text-sm"
              >
                <dt className="text-text-secondary">{label}</dt>
                <dd className="font-medium text-text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className="flex flex-1 flex-col gap-10 pt-2">
        <div className="flex flex-col gap-6">
          <header className="flex flex-col gap-3">
            {eyebrow}
            <h1 className="font-semibold text-[48px] text-text-primary leading-tight tracking-[-1.5px]">
              {berry.name}
            </h1>
            {berry.dominantFlavors.length > 0 && (
              <ul aria-label="Dominant flavor" className="flex gap-2">
                {berry.dominantFlavors.map((flavor) => (
                  <li key={flavor}>
                    <Badge>{flavor}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </header>
          {berry.heldEffect && (
            <section className="flex flex-col gap-2 rounded-md bg-surface px-6 py-5">
              <h2 className="flex items-center gap-2 font-semibold text-sm text-text-secondary">
                <Sparkles aria-hidden className="size-4" />
                Held effect
              </h2>
              <p className="text-base text-text-primary">{berry.heldEffect}</p>
            </section>
          )}
        </div>

        <section className="flex max-w-140 flex-col gap-3.5">
          <div className="flex items-baseline gap-2">
            <h2 className="font-semibold text-lg text-text-primary">
              Flavor profile
            </h2>
            <span className="text-sm text-text-tertiary">
              Potency 0 to {MAX_FLAVOR_POTENCY}
            </span>
          </div>
          <dl className="flex flex-col gap-3.5">
            {berry.flavors.map(({ label, potency }) => (
              <StatRow
                key={label}
                label={label}
                value={potency}
                max={MAX_FLAVOR_POTENCY}
              />
            ))}
          </dl>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-semibold text-lg text-text-primary">
            Natural Gift
          </h2>
          <div className="flex items-center gap-3">
            <Badge>{berry.naturalGift.type}</Badge>
            <span className="font-mono text-sm text-text-secondary">
              {berry.naturalGift.power} power
            </span>
          </div>
          <p className="text-sm text-text-secondary">
            Used with the move Natural Gift, this berry turns into a{" "}
            {berry.naturalGift.type}-type attack.
          </p>
        </section>
      </div>
    </article>
  );
}
