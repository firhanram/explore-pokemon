import type { Metadata } from "next";
import { Suspense } from "react";
import { getBerryDetail } from "@/features/detail/api/berry-detail";
import { BerryDetail } from "@/features/detail/components/berry-detail";
import { BerryDetailSkeleton } from "@/features/detail/components/berry-detail-skeleton";
import { BerryNotFound } from "@/features/detail/components/berry-not-found";
import { formatName } from "@/shared/utils/berry";

type Props = {
  params: Promise<{ name: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  return { title: `${formatName(decodeURIComponent(name))} Berry · Berries` };
}

async function BerryDetailContent({ params }: Props) {
  const { name } = await params;
  const berry = await getBerryDetail(name);

  if (!berry) {
    return <BerryNotFound name={name} />;
  }
  return (
    <BerryDetail
      berry={berry}
      eyebrow={
        <span className="font-mono text-sm text-text-tertiary">
          {berry.number}
        </span>
      }
    />
  );
}

export default function BerryDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<BerryDetailSkeleton />}>
      <BerryDetailContent params={params} />
    </Suspense>
  );
}
