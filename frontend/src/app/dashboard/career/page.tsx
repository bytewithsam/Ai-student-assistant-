import { ModuleWorkspace } from "@/components/dashboard/module-workspace";
import { PLATFORM_MODULES } from "@/lib/modules";

export default function CareerPage() {
  const mod = PLATFORM_MODULES.find((item) => item.slug === "career")!;
  return <ModuleWorkspace module={mod} />;
}
