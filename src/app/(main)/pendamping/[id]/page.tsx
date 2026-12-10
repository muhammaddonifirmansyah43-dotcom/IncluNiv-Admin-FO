import PendampingDetailClient from "../component/PendampingDetailClient";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PendampingDetailPage({ params }: Props) {
  const { id } = await params;

  return <PendampingDetailClient id={id} />;
}
