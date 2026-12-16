import { Alert } from "@repo/ui/alert";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import type { NewBerry } from "@/features/add/types/add-berry";
import { getCustomBerryHref } from "@/shared/utils/berry";

export function AddedBerry({ berry }: { berry: NewBerry }) {
  const flavor =
    berry.dominantFlavors.length > 0
      ? `${berry.dominantFlavors.join(" / ")} flavor`
      : "no main flavor";

  return (
    <Alert
      role="status"
      icon={<CircleCheck aria-hidden className="text-success" />}
      title={`${berry.name} was added to your library`}
    >
      {berry.firmness} · {flavor} · Natural Gift {berry.naturalGift.type}{" "}
      {berry.naturalGift.power}.{" "}
      <Link
        href={getCustomBerryHref(berry.slug)}
        className="font-medium text-text-primary underline underline-offset-2"
      >
        View {berry.name}
      </Link>
    </Alert>
  );
}
