import { Alert } from "@repo/ui/alert";
import { CircleCheck } from "lucide-react";
import type { NewBerry } from "@/features/add/types/add-berry";

export function AddedBerry({ berry }: { berry: NewBerry }) {
  const flavor =
    berry.dominantFlavors.length > 0
      ? `${berry.dominantFlavors.join(" / ")} flavor`
      : "no main flavor";

  return (
    <Alert
      role="status"
      icon={<CircleCheck aria-hidden className="text-success" />}
      title={`${berry.name} passed every check`}
    >
      {berry.firmness} · {flavor} · Natural Gift {berry.naturalGift.type}{" "}
      {berry.naturalGift.power}. It isn't saved anywhere yet, so it won't show
      up in the list.
    </Alert>
  );
}
