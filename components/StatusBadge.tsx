interface StatusBadgeProps {
  status: string;
}

const styles: Record<string, string> = {
  ACTIVE: "bg-success/15 text-success",
  DELIVERED: "bg-success/15 text-success",
  PAID: "bg-primary/15 text-primary",
  PENDING: "bg-accent/15 text-accent",
  EXPIRED: "bg-muted/15 text-muted",
  CANCELLED: "bg-danger/15 text-danger",
  REFUNDED: "bg-danger/15 text-danger",
  OPEN: "bg-primary/15 text-primary",
  CLOSED: "bg-muted/15 text-muted",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const cls = styles[status] ?? "bg-muted/15 text-muted";
  return <span className={`badge ${cls}`}>{status}</span>;
}
