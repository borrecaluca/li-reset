import { notFound } from "next/navigation";
import { ProtocolRunner } from "@/components/protocol-runner";
import { getProtocolById } from "@/lib/protocols";

type SessionPageProps = {
  params: {
    protocolId: string;
  };
};

export function generateStaticParams() {
  return [
    { protocolId: "reset-mentale-3-minuti" },
    { protocolId: "respiro-4-4-4" },
    { protocolId: "focus-pre-performance" },
    { protocolId: "chiusura-giornata" },
    { protocolId: "anti-ruminazione" }
  ];
}

export default function SessionPage({ params }: SessionPageProps) {
  const protocol = getProtocolById(params.protocolId);

  if (!protocol) {
    notFound();
  }

  return <ProtocolRunner protocol={protocol} />;
}
