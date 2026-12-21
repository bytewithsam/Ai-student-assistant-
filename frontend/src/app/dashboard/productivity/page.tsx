import { ModuleWorkspace } from "@/components/dashboard/module-workspace";
import { PLATFORM_MODULES } from "@/lib/modules";

export default function ProductivityPage() {
  const mod = PLATFORM_MODULES.find((item) => item.slug === "productivity")!;
  return <ModuleWorkspace module={mod} />;
}
