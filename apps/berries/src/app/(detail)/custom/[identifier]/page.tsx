import { CustomNotice } from "@repo/ui/custom-notice";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getCustomBerryDetail } from "@/features/detail/api/custom-berry-detail";
import { BerryDetail } from "@/features/detail/components/berry-detail";
import { BerryDetailSkeleton } from "@/features/detail/components/berry-detail-skeleton";
import { BerryNotFound } from "@/features/detail/components/berry-not-found";

type Props = {
  params: Promise<{ identifier: string }>;
};

async function readIdentifier(params: Props["params"]) {
  const { identifier } = await params;
  try {
    return decodeURIComponent(identifier);
  } catch {
    return identifier;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const berry = await getCustomBerryDetail(await readIdentifier(params));
  return { title: `${berry?.name ?? "Berry not found"} · Berries` };
}

async function CustomBerryDetailContent({ params }: Props) {
  const identifier = await readIdentifier(params);
  const berry = await getCustomBerryDetail(identifier);

  if (!berry) {
    return <BerryNotFound name={identifier} />;
  }
  return <BerryDetail berry={berry} eyebrow={<CustomNotice />} />;
}

export default function CustomBerryDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<BerryDetailSkeleton />}>
      <CustomBerryDetailContent params={params} />
    </Suspense>
  );
}
