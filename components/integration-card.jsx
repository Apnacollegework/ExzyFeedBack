import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function IntegrationCard({ integration }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>{integration.projectName}</CardTitle>
            <p className="mt-1 text-sm text-slate-500">{integration.websiteUrl}</p>
          </div>
          <Badge variant="success">{integration.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2 text-sm">
          <div className="flex justify-between gap-3"><span className="text-slate-500">Integration ID</span><span className="font-mono">{integration.integrationId}</span></div>
          <div className="flex justify-between gap-3"><span className="text-slate-500">Template</span><span>{integration.templateType.replaceAll("_", " ")}</span></div>
        </div>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/integrations/${integration.integrationId}`}>
            View setup <ExternalLink className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
