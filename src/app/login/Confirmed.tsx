"use client";

import { useEffect, useState } from "react";

/**
 * A confirmation link opened from an email the app asked for arrives here
 * with its result after the "#". The account is confirmed at that point;
 * say so, and take the tokens out of the address bar.
 */
export function Confirmed() {
  const [kind, setKind] = useState<"ok" | "expired" | null>(null);
  useEffect(() => {
    const hash = window.location.hash;
    if (!/(access_token|error_code)=/.test(hash)) return;
    // Read once on arrival: the address bar is outside React.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setKind(hash.includes("access_token=") ? "ok" : "expired");
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, []);
  if (!kind) return null;
  return (
    <p role="status" className="mt-4 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
      {kind === "ok"
        ? "Your email is confirmed. Sign in here, or go back to the app and sign in there."
        : "That link has expired or was already used. If you already confirmed, just sign in."}
    </p>
  );
}
