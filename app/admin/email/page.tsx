import { BulkEmailForm } from "@/components/BulkEmailForm";

export const dynamic = "force-dynamic";

export default function AdminEmailPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Bulk email</h1>
      <p className="mt-1 text-sm text-muted">
        Send announcements, renewal reminders or promos to your customers.
      </p>
      <div className="mt-6">
        <BulkEmailForm />
      </div>
    </div>
  );
}
