import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/utils";

export function FeedbackTable({ feedbacks, integrations = [] }) {
  const projectById = new Map(integrations.map((item) => [item.integrationId, item.projectName]));

  if (!feedbacks.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="font-medium text-slate-950">No feedback received yet.</p>
        <p className="mt-1 text-sm text-slate-500">Once users submit feedback from your website, it will appear here.</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date & Time</TableHead>
          <TableHead>Project</TableHead>
          <TableHead>Rating</TableHead>
          <TableHead>Message</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>User ID</TableHead>
          <TableHead>Extra Param 1</TableHead>
          <TableHead>Extra Param 2</TableHead>
          <TableHead>Page URL</TableHead>
          <TableHead>Device</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {feedbacks.map((feedback) => (
          <TableRow key={feedback.id}>
            <TableCell className="whitespace-nowrap">{formatDateTime(feedback.createdAt)}</TableCell>
            <TableCell>{projectById.get(feedback.integrationId) || feedback.integrationId}</TableCell>
            <TableCell><Badge variant="warning">{feedback.rating}/5</Badge></TableCell>
            <TableCell className="min-w-56">{feedback.message || "-"}</TableCell>
            <TableCell>{feedback.name || "-"}</TableCell>
            <TableCell>{feedback.userId || "-"}</TableCell>
            <TableCell>{feedback.extraParam1 || "-"}</TableCell>
            <TableCell>{feedback.extraParam2 || "-"}</TableCell>
            <TableCell className="max-w-64 truncate">{feedback.pageUrl || "-"}</TableCell>
            <TableCell>{feedback.deviceType || "-"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
