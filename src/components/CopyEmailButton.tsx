"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback jika clipboard diblokir browser
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      onClick={handleCopy}
      type="button"
      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/10 hover:text-white cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-400" />
          <span className="text-emerald-300">Email Tersalin!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-indigo-400" />
          <span>Salin Email</span>
        </>
      )}
    </button>
  );
}