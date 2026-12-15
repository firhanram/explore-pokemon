"use client";

import { Badge } from "@repo/ui/badge";
import { ErrorState } from "@repo/ui/error-state";
import { StatRow } from "@repo/ui/stat-row";
import { PokemonNotFoundError } from "@/features/detail/api/pokemon-detail";
import { PokemonArtwork } from "@/features/detail/components/pokemon-artwork";
import { PokemonDetailSkeleton } from "@/features/detail/components/pokemon-detail-skeleton";
import { PokemonNotFound } from "@/features/detail/components/pokemon-not-found";
import { usePokemonDetailQuery } from "@/features/detail/hooks/queries/use-pokemon-detail-query";
import { MAX_BASE_STAT } from "@/features/detail/utils/pokemon-detail";

export function PokemonDetail({ name }: { name: string }) {
  const {
    data: pokemon,
    isPending,
    error,
    refetch,
  } = usePokemonDetailQuery(name);

  if (isPending) {
    return <PokemonDetailSkeleton />;
  }

  if (error instanceof PokemonNotFoundError) {
    return <PokemonNotFound name={name} />;
  }

  if (error) {
    return (
      <ErrorState
        className="mt-8 mb-30 rounded-lg border border-border"
        title="Couldn't load Pokémon"
        description="Check your connection and try again."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <article className="flex flex-col gap-16 pt-8 pb-20 lg:flex-row">
      <PokemonArtwork src={pokemon.artworkUrl} />
      <div className="flex flex-1 flex-col gap-10 pt-2">
        <header className="flex flex-col gap-3">
          <span className="font-mono text-sm text-text-tertiary">
            {pokemon.dexNumber}
          </span>
          <h1 className="font-semibold text-[48px] text-text-primary leading-tight tracking-[-1.5px]">
            {pokemon.name}
          </h1>
          <ul aria-label="Types" className="flex gap-2">
            {pokemon.types.map((type) => (
              <li key={type}>
                <Badge>{type}</Badge>
              </li>
            ))}
          </ul>
        </header>

        <section className="flex flex-col gap-4">
          <h2 className="font-semibold text-lg text-text-primary">Abilities</h2>
          <ul className="flex flex-col gap-4">
            {pokemon.abilities.map((ability) => (
              <li key={ability.name} className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-base text-text-primary">
                    {ability.name}
                  </h3>
                  {ability.isHidden && <Badge size="sm">Hidden</Badge>}
                </div>
                {ability.description && (
                  <p className="text-sm text-text-secondary">
                    {ability.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-3.5">
          <h2 className="font-semibold text-lg text-text-primary">
            Base stats
          </h2>
          <dl className="flex flex-col gap-3.5">
            {pokemon.stats.map((stat) => (
              <StatRow
                key={stat.label}
                label={stat.label}
                value={stat.value}
                max={MAX_BASE_STAT}
              />
            ))}
            <div className="flex gap-4 border-border border-t pt-3 font-semibold text-sm text-text-primary">
              <dt className="w-18">Total</dt>
              <dd className="w-8 text-right font-mono">{pokemon.totalStats}</dd>
            </div>
          </dl>
        </section>
      </div>
    </article>
  );
}
