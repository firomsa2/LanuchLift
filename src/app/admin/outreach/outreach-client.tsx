"use client";

import { useState } from "react";
import { Copy, Check, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { demoCampaign } from "@/lib/demo-data";

const campaignTypes = [
  { value: "cold_email", label: "Cold Email" },
  { value: "linkedin_message", label: "LinkedIn" },
  { value: "twitter_dm", label: "Twitter DM" },
  { value: "reddit_message", label: "Reddit" },
  { value: "community_intro", label: "Community Post" },
];

const variables = ["{{first_name}}", "{{company_name}}", "{{product_name}}", "{{industry}}"];

function MessageCard({
  label,
  body,
}: {
  label: string;
  body: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(body);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-sm">{label}</CardTitle>
        <Button variant="ghost" size="sm" onClick={copy}>
          {copied ? (
            <>
              <Check className="size-4 text-secondary" /> Copied
            </>
          ) : (
            <>
              <Copy className="size-4" /> Copy
            </>
          )}
        </Button>
      </CardHeader>
      <CardContent>
        <pre className="whitespace-pre-wrap break-words font-sans text-sm text-muted-foreground">
          {body}
        </pre>
      </CardContent>
    </Card>
  );
}

export function OutreachClient() {
  const [type, setType] = useState("cold_email");

  return (
    <div className="space-y-6">
      <Tabs value={type} onValueChange={setType}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <TabsList className="flex-wrap">
            {campaignTypes.map((t) => (
              <TabsTrigger key={t.value} value={t.value}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Personalization:</span>
            {variables.map((v) => (
              <Badge key={v} variant="muted" className="font-mono text-[10px]">
                {v}
              </Badge>
            ))}
          </div>
        </div>

        {campaignTypes.map((t) => (
          <TabsContent key={t.value} value={t.value} className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              {demoCampaign.messages.map((m) => (
                <MessageCard key={m.kind} label={m.label} body={m.body} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center gap-3 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-medium">Want a fresh angle?</p>
            <p className="text-sm text-muted-foreground">
              Regenerate this campaign with a different tone or hook.
            </p>
          </div>
          <Button variant="brand">
            <Sparkles className="size-4" />
            Generate new campaign
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
