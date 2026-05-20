import { notFound } from "next/navigation";
import { verifyShareToken } from "@/lib/share-token";
import { ShareView } from "./ShareView";

export default async function SharePage({
  params,
  searchParams,
}: {
  params: Promise<{ caseId: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { caseId } = await params;
  const { token } = await searchParams;

  if (!token) {
    return notFound();
  }
  const payload = verifyShareToken(token);
  if (!payload || payload.caseId !== caseId) {
    return notFound();
  }

  return <ShareView caseId={caseId} scope={payload.scope} />;
}
