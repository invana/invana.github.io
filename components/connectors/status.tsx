import { connectorStatusLabels, type ConnectorStatus } from "@/lib/connector-meta";

/**
 * A connector's support status. Drawn as an outline, unlike the solid build
 * status chip on /platform: the two answer different questions ("is it
 * tested?" against "does it exist?").
 */
const tone: Record<ConnectorStatus, string> = {
  supported: "border-primary/60 text-primary",
  compatible: "border-warning/60 text-warning",
};

export function ConnectorStatusChip({
  status,
  className = "",
}: {
  status: ConnectorStatus;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap border bg-transparent px-2 py-0.5 font-mono text-xs uppercase tracking-wider ${tone[status]} ${className}`}
    >
      {connectorStatusLabels[status]}
    </span>
  );
}
