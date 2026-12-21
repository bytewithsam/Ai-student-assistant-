export type ServiceStatusValue =
  | "connected"
  | "configured"
  | "not_configured"
  | "unreachable";

export interface ServiceCheck {
  status: ServiceStatusValue;
  detail: string | null;
}

export interface HealthResponse {
  status: "ok" | "degraded";
  service: string;
  version: string;
  environment: string;
  timestamp: string;
  database: ServiceCheck;
  supabase: ServiceCheck;
}

export interface AuthStatusResponse {
  provider: string;
  configured: boolean;
  jwt_secret_configured: boolean;
  jwks_configured: boolean;
  audience: string;
}

export interface ModuleSummary {
  id: string;
  slug: "learning" | "content-studio" | "communication" | "career" | "productivity";
  name: string;
  short_description: string;
  phase: string;
  status: "foundation" | "planned";
  route: string;
  capabilities: string[];
}

export interface ModuleListResponse {
  total: number;
  modules: ModuleSummary[];
}

export interface AuthenticatedUser {
  id: string;
  email: string | null;
  role: string | null;
  app_metadata: Record<string, unknown>;
  user_metadata: Record<string, unknown>;
}
