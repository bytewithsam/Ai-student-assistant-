import { AuthShell } from "@/components/auth/auth-shell";
import { AuthForm } from "@/components/auth/auth-form";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to access your AI Student Companion workspace."
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}
