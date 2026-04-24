"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, LoaderCircle, LogIn, Mail, ShieldCheck, UserPlus } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useFirebase } from "@/context/firebase";

type AuthMode = "login" | "signup";

const firebaseErrorMap: Record<string, string> = {
  "auth/email-already-in-use": "That email is already registered. Try signing in instead.",
  "auth/invalid-credential": "Email or password is incorrect.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/missing-password": "Enter your password to continue.",
  "auth/popup-closed-by-user": "Google sign-in was closed before finishing.",
  "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
  "auth/weak-password": "Use a stronger password with at least 6 characters.",
};

function getFriendlyError(error: unknown) {
  if (typeof error === "object" && error && "code" in error) {
    const code = String(error.code);
    return firebaseErrorMap[code] ?? "Authentication failed. Please try again.";
  }

  return "Authentication failed. Please try again.";
}

export default function AuthPage() {
  const router = useRouter();
  const { registerUser, loginUser, signInWithGoogle, isLoggedIn, loading } = useFirebase();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!loading && isLoggedIn) {
      router.replace("/dashboard");
    }
  }, [isLoggedIn, loading, router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage("");

    try {
      if (mode === "signup") {
        await registerUser(email.trim(), password, name.trim());
      } else {
        await loginUser(email.trim(), password);
      }

      router.replace("/dashboard");
    } catch (error) {
      setErrorMessage(getFriendlyError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleAuth = async () => {
    setSubmitting(true);
    setErrorMessage("");

    try {
      await signInWithGoogle();
      router.replace("/dashboard");
    } catch (error) {
      setErrorMessage(getFriendlyError(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.08),_transparent_30%),linear-gradient(180deg,_#fff7ed_0%,_#f8fafc_100%)] px-6 py-10 text-slate-950 md:px-10">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_transparent_60%)]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_minmax(0,30rem)]">
        <section className="max-w-2xl space-y-6">
          <p className="inline-flex items-center rounded-full border border-amber-300 bg-white/85 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">
            Secure Workspace Access
          </p>
          <h1 className="text-5xl font-semibold leading-tight md:text-6xl">
            Sign in once, then let your dashboard and task flow stay synced.
          </h1>
          <p className="text-lg leading-8 text-slate-600">
            This auth page uses your `firebase.jsx` context provider for email/password auth
            and Google sign-in inside the Next.js app router.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="p-5">
              <ShieldCheck className="h-8 w-8 text-emerald-600" />
              <h2 className="mt-4 text-lg font-semibold">Protected by Firebase</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Use the same provider pattern you would in React, now wrapped at the app
                layout level in Next.js.
              </p>
            </Card>
            <Card className="p-5">
              <Mail className="h-8 w-8 text-amber-600" />
              <h2 className="mt-4 text-lg font-semibold">Email or Google</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Create an account, sign in again later, or continue with Google from one
                clean screen.
              </p>
            </Card>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition hover:text-slate-950"
          >
            Back to home
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Card className="p-6 md:p-8">
            <div className="grid grid-cols-2 rounded-2xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  mode === "login" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  mode === "signup" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
                }`}
              >
                Sign up
              </button>
            </div>

            <div className="mt-6">
              <h2 className="text-2xl font-semibold">
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {mode === "login"
                  ? "Use your email and password to get into the dashboard."
                  : "Set up a new account and start managing your tasks right away."}
              </p>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              {mode === "signup" && (
                <label className="block space-y-2">
                  <span className="text-sm font-medium text-slate-700">Full name</span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Ankush Gupta"
                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-400"
                    required
                  />
                </label>
              )}

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Email address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-400"
                  required
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={mode === "signup" ? "At least 6 characters" : "Enter your password"}
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-amber-400"
                  minLength={6}
                  required
                />
              </label>

              {errorMessage && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {errorMessage}
                </div>
              )}

              <Button className="w-full" type="submit" disabled={submitting || loading}>
                {submitting ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Processing
                  </>
                ) : mode === "login" ? (
                  <>
                    <LogIn className="h-4 w-4" />
                    Sign in
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    Create account
                  </>
                )}
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-slate-400">
              <span className="h-px flex-1 bg-slate-200" />
              or continue with
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <Button
              variant="ghost"
              className="w-full border border-slate-200 bg-white"
              onClick={handleGoogleAuth}
              disabled={submitting || loading}
            >
              {submitting ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.4c-.2 1.2-.9 2.2-1.9 2.9l3.1 2.4c1.8-1.7 2.9-4.2 2.9-7.2 0-.7-.1-1.4-.2-2H12Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 21c2.6 0 4.8-.9 6.4-2.5l-3.1-2.4c-.9.6-2 .9-3.3.9-2.5 0-4.6-1.7-5.4-4H3.4v2.5A9.7 9.7 0 0 0 12 21Z"
                  />
                  <path
                    fill="#4A90E2"
                    d="M6.6 13c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V6.5H3.4A9.8 9.8 0 0 0 2.3 11c0 1.6.4 3.1 1.1 4.5L6.6 13Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M12 5.1c1.4 0 2.6.5 3.6 1.4l2.7-2.7C16.8 2.4 14.6 1.5 12 1.5 8.2 1.5 4.8 3.7 3.4 6.5l3.2 2.5c.8-2.3 2.9-3.9 5.4-3.9Z"
                  />
                </svg>
              )}
              Continue with Google
            </Button>
          </Card>
        </motion.section>
      </div>
    </main>
  );
}
