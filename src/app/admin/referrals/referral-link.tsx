"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { demoReferrals } from "@/lib/demo-data";

export function ReferralLink() {
  const [copied, setCopied] = useState(false);
  const link = `https://launchlift.app/r/${demoReferrals.code}`;

  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Input readOnly value={link} className="font-mono text-sm" />
      <Button variant="brand" onClick={copy} className="shrink-0">
        {copied ? (
          <>
            <Check className="size-4" /> Copied
          </>
        ) : (
          <>
            <Copy className="size-4" /> Copy link
          </>
        )}
      </Button>
    </div>
  );
}
