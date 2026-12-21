import { ModuleWorkspace } from "@/components/dashboard/module-workspace";
import { PLATFORM_MODULES } from "@/lib/modules";

export default function ContentStudioPage() {
  const mod = PLATFORM_MODULES.find((item) => item.slug === "content-studio")!;
  return <ModuleWorkspace module={mod} />;
}
