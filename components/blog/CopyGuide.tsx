"use client";

import { useState } from "react";

export function CopyGuide({ url }: { url: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <div className="min-w-0">
      <button type="button" onClick={copy} className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-mint/35 px-5 text-sm font-bold text-mint hover:bg-mint/10">
        کپی لینک راهنما
      </button>
      <div role="status" className="text-sm leading-7 text-muted">
        {status === "copied" && "لینک کپی شد."}
        {status === "manual" && <p>این نشانی را کپی کن <bdi dir="ltr" className="block select-all break-all">{url}</bdi></p>}
      </div>
    </div>
  );
}
