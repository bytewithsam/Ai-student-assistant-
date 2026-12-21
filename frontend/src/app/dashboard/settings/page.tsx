import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { API_BASE_URL } from "@/lib/api";

export default function SettingsPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2f6fed]">
          System
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#0b1320]">
          Workspace Settings
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Environment configuration status for the frontend client. Secrets are never exposed here.
        </p>
      </div>

      <Card className="border-slate-200 bg-white">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-[#0b1320]">
            Connected Services
          </CardTitle>
          <CardDescription className="text-xs">
            Update values in <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px]">frontend/.env.local</code> and restart the dev server.
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-slate-100 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 py-3">
            <div>
              <p className="font-medium text-[#0b1320]">FastAPI Backend URL</p>
              <p className="text-xs text-slate-500">NEXT_PUBLIC_API_URL</p>
            </div>
            <code className="rounded bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
              {API_BASE_URL}
            </code>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 py-3">
            <div>
              <p className="font-medium text-[#0b1320]">Supabase Public Auth Client</p>
              <p className="text-xs text-slate-500">
                NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
              </p>
            </div>
            <Badge variant={supabaseReady ? "success" : "warning"}>
              {supabaseReady ? "configured" : "not configured"}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
