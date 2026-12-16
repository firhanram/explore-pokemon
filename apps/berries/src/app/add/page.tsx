import { BackLink } from "@repo/ui/back-link";
import type { Metadata } from "next";
import { AddBerryForm } from "@/features/add/components/add-berry-form";

export const metadata: Metadata = {
  title: "Add a berry · Berries",
};

export default function AddBerryPage() {
  return (
    <main className="mx-auto flex w-full max-w-360 flex-col px-6 pt-8 sm:px-16">
      <BackLink href="/">All berries</BackLink>
      <header className="flex flex-col gap-2 pt-6 pb-10">
        <h1 className="font-semibold text-2xl text-text-primary tracking-[-1px]">
          Add a berry
        </h1>
        <p className="text-base text-text-secondary">
          Create your own berry. It's saved to your library and marked as
          Custom.
        </p>
      </header>
      <AddBerryForm />
    </main>
  );
}
