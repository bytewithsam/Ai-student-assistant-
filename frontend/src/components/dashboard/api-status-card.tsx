"use client";

import * as React from "react";
import { RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { API_BASE_URL, apiClient } from "@/lib/api";
import type { HealthResponse } from "@/types/api";

export function ApiStatusCard() {
  const [health, setHealth] = React.useState<HealthResponse | null>(null);
  const [moduleCount, setModuleCount] = React.useState<number | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const checkStatus = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [healthData, modulesData] = await Promise.all([
        apiClient.getHealth(),
        apiClient.getModules(),
      ]);
      setHealth(healthData);
      setModuleCount(modulesData.total);
    } catch {
      setHealth(null);
      setModuleCount(null);
      setError(`Could not reach FastAPI backend at ${API_BASE_URL}. Start uvicorn to enable live checks.`);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void checkStatus();
  }, [checkStatus]);

  function statusBadge(value?: string) {
    if (!value) return <Badge variant="outline">Unknown</Badge>;
    if (value === "ok" || value === "connected" || value === "configured") {
      return <Badge variant="success">{value.replace("_", " ")}</Badge>;
    }
    if (value === "not_configured") {
      return <Badge variant="warning">not configured</Badge>;
    }
    return <Badge variant="destructive">{value}</Badge>;
  }

  return (
    <Card className="border-slate-200 bg-white">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
        <div>
          <CardTitle className="text-base font-semibold text-[#0b1320]">
            Backend API Connectivity
          </CardTitle>
          <CardDescription className="mt-1 text-xs">
            Live check against <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px]">{API_BASE_URL}/api/v1/health</code>
          </CardDescription>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => void checkStatus()}
          disabled={loading}
          className="h-8 gap-1.5 text-xs"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {error ? (
          <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
            {error}
          </div>
        ) : (
          <div className="divide-y divide-slate-100 rounded-md border border-slate-100">
            <div className="flex items-center justify-between px-3.5 py-2.5 text-sm">
              <span className="text-slate-600">FastAPI Service</span>
              {loading ? (
                <span className="text-xs text-slate-400">Checking...</span>
              ) : (
                statusBadge(health?.status)
              )}
            </div>
            <div className="flex items-center justify-between px-3.5 py-2.5 text-sm">
              <span className="text-slate-600">PostgreSQL Database</span>
              {loading ? (
                <span className="text-xs text-slate-400">Checking...</span>
              ) : (
                statusBadge(health?.database.status)
              )}
            </div>
            <div className="flex items-center justify-between px-3.5 py-2.5 text-sm">
              <span className="text-slate-600">Supabase Auth Config</span>
              {loading ? (
                <span className="text-xs text-slate-400">Checking...</span>
              ) : (
                statusBadge(health?.supabase.status)
              )}
            </div>
            <div className="flex items-center justify-between px-3.5 py-2.5 text-sm">
              <span className="text-slate-600">Registered Modules</span>
              <span className="text-xs font-semibold text-[#0b1320]">
                {loading ? "..." : moduleCount ?? "—"}
              </span>
            </div>
          </div>
        )}
        {health?.version && (
          <p className="text-[11px] text-slate-400">
            API v{health.version} ({health.environment}) — checked{" "}
            {new Date(health.timestamp).toLocaleTimeString()}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
