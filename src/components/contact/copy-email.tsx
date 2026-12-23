"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const labels = {
  ready: "Copy email",
  copied: "Copied",
  failed: "Couldn't copy",
};

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<keyof typeof labels>("ready");

  useEffect(() => {
    if (status === "ready") return;
    const timer = setTimeout(() => setStatus("ready"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      {/* The fixed width stops the other buttons moving when the label changes. */}
      <Button onClick={copy} className="w-44 shadow-black">
        {status === "copied" ? <Check /> : <Copy />}
        {labels[status]}
      </Button>
      <span role="status" className="sr-only">
        {status === "ready" ? "" : labels[status]}
      </span>
    </>
  );
}
