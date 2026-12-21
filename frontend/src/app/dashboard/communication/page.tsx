import { ModuleWorkspace } from "@/components/dashboard/module-workspace";
import { PLATFORM_MODULES } from "@/lib/modules";

export default function CommunicationPage() {
  const mod = PLATFORM_MODULES.find((item) => item.slug === "communication")!;
  return <ModuleWorkspace module={mod} />;
}
