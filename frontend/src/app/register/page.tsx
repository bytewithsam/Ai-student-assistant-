import { AuthShell } from "@/components/auth/auth-shell";
import { AuthForm } from "@/components/auth/auth-form";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Set up your personal workspace for learning, communication, and career preparation."
    >
      <AuthForm mode="register" />
    </AuthShell>
  );
}
