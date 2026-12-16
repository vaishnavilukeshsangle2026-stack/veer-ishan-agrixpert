import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useApp } from "@/components/agrixpert/app-context";
import { PageTitle } from "@/components/agrixpert/parts";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reset-password")({
  head: () => pageHead("Set a new password | AGRIXPERT", "Choose a new password for your AGRIXPERT account."),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { toast } = useApp();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) {
      setError("This link has expired or was already used. Ask for a new reset link from the sign-in page.");
      return;
    }
    toast("Your password was changed.");
    void navigate({ to: "/reports", replace: true });
  }

  return (
    <>
      <PageTitle title="Set a new password" desc="Choose a new password for your account." />
      <div className="form-card auth-card">
        <form onSubmit={onSubmit}>
          <label htmlFor="newPassword">New password</label>
          <input
            id="newPassword"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            maxLength={72}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && (
            <p className="auth-msg error" role="alert">
              {error}
            </p>
          )}
          <button className="btn" style={{ marginTop: 18 }} disabled={busy}>
            {busy ? "Please wait…" : "Save new password"}
          </button>
        </form>
      </div>
    </>
  );
}
