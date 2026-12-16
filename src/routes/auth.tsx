import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useApp } from "@/components/agrixpert/app-context";
import { PageTitle } from "@/components/agrixpert/parts";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead(
      "Sign in | AGRIXPERT",
      "Sign in to AGRIXPERT to keep your plant reports and farming questions on every device.",
    ),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";

function AuthPage() {
  const { user } = useApp();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (user) void navigate({ to: "/reports", replace: true });
  }, [user, navigate]);

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
    setNotice(null);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    const address = email.trim();
    try {
      if (mode === "signin") {
        const { error: err } = await supabase.auth.signInWithPassword({ email: address, password });
        if (err)
          setError(
            /confirm/i.test(err.message)
              ? "Please open the confirmation link we emailed you, then sign in."
              : "The email or password is not correct.",
          );
      } else if (mode === "signup") {
        const { data, error: err } = await supabase.auth.signUp({
          email: address,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (err) setError(err.message);
        else if (!data.session) setNotice("Almost done. Open the confirmation link we sent to your email, then sign in.");
      } else {
        const { error: err } = await supabase.auth.resetPasswordForEmail(address, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (err) setError(err.message);
        else setNotice("If this email has an account, a link to set a new password is on its way.");
      }
    } catch {
      setError("Could not reach the service. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  const title = mode === "signin" ? "Sign in" : mode === "signup" ? "Create your account" : "Reset your password";

  return (
    <>
      <PageTitle title={title} desc="Keep your plant reports and farming questions on every device you use." />
      <div className="form-card auth-card">
        <form onSubmit={onSubmit}>
          <label htmlFor="authEmail">Email</label>
          <input
            id="authEmail"
            type="email"
            autoComplete="email"
            required
            maxLength={255}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {mode !== "forgot" && (
            <>
              <label htmlFor="authPassword">Password</label>
              <input
                id="authPassword"
                type="password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
                minLength={6}
                maxLength={72}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </>
          )}
          {error && (
            <p className="auth-msg error" role="alert">
              {error}
            </p>
          )}
          {notice && (
            <p className="auth-msg" role="status">
              {notice}
            </p>
          )}
          <button className="btn" style={{ marginTop: 18 }} disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "signin"
                ? "Sign in"
                : mode === "signup"
                  ? "Create account"
                  : "Email me a reset link"}
          </button>
        </form>
        <div className="auth-links">
          {mode === "signin" ? (
            <>
              <button type="button" className="text-btn" onClick={() => switchMode("signup")}>
                New here? Create an account
              </button>
              <button type="button" className="text-btn" onClick={() => switchMode("forgot")}>
                Forgot password?
              </button>
            </>
          ) : (
            <button type="button" className="text-btn" onClick={() => switchMode("signin")}>
              Already have an account? Sign in
            </button>
          )}
        </div>
      </div>
    </>
  );
}
