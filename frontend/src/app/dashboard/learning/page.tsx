import { ModuleWorkspace } from "@/components/dashboard/module-workspace";
import { PLATFORM_MODULES } from "@/lib/modules";

export default function LearningPage() {
  const mod = PLATFORM_MODULES.find((item) => item.slug === "learning")!;
  return <ModuleWorkspace module={mod} />;
}
