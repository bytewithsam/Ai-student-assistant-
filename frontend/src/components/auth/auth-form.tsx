"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface AuthFormProps {
  mode: "login" | "register";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [message, setMessage] = React.useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    const supabase = createClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in frontend/.env.local."
      );
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "register") {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName.trim(),
            },
          },
        });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        setMessage(
          "Account request submitted. Check your email inbox to confirm your address before signing in."
        );
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) {
          setError(signInError.message);
          return;
        }
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError("Unable to reach Supabase authentication service. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-5">
      {!configured && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-md border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2f6fed]" />
          <div>
            <p className="font-semibold text-[#0b1320]">Supabase setup pending</p>
            <p className="mt-0.5">
              Authentication is wired to Supabase Auth. Add{" "}
              <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px]">
                NEXT_PUBLIC_SUPABASE_URL
              </code>{" "}
              and{" "}
              <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px]">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </code>{" "}
              to <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px]">frontend/.env.local</code>{" "}
              to enable live sign-in.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {message && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "register" && (
          <div className="space-y-1.5">
            <Label htmlFor="full-name">Full name</Label>
            <Input
              id="full-name"
              type="text"
              autoComplete="name"
              required
              placeholder="Aarav Sharma"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
            />
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="email">University or personal email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            required
            placeholder="student@university.edu"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            required
            minLength={8}
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="h-10 w-full bg-[#2f6fed] text-white hover:bg-[#2258c7]"
        >
          {submitting
            ? mode === "login"
              ? "Signing in..."
              : "Creating account..."
            : mode === "login"
            ? "Sign in"
            : "Create account"}
        </Button>
      </form>

      <div className="border-t border-slate-100 pt-4 text-center text-xs text-slate-600">
        {mode === "login" ? (
          <>
            New to AI Student Companion?{" "}
            <Link
              href="/register"
              className="font-medium text-[#2f6fed] underline-offset-4 hover:underline"
            >
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-[#2f6fed] underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </>
        )}
      </div>

      <div className="text-center">
        <Link
          href="/dashboard"
          className="text-xs font-medium text-slate-500 underline-offset-4 transition-colors hover:text-[#0b1320] hover:underline"
        >
          Inspect initialized dashboard layout
        </Link>
      </div>
    </div>
  );
}
