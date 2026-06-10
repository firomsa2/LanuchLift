"use client";

import { useState } from "react";
import { Save, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { demoProduct } from "@/lib/demo-data";

/**
 * Product Profile form. Pre-filled with demo data.
 * TODO: replace local state with a Server Action that upserts into `products`
 * (see src/lib/supabase/server) and generate `summary` / `acquisition_plan`.
 */
export function ProductForm() {
  const [form, setForm] = useState({
    name: demoProduct.name,
    website_url: demoProduct.website_url,
    description: demoProduct.description,
    industry: demoProduct.industry,
    pricing_model: demoProduct.pricing_model,
    monthly_price: String(demoProduct.monthly_price),
    target_market: demoProduct.target_market,
    competitors: demoProduct.competitors.join(", "),
    launch_date: demoProduct.launch_date,
  });

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Product details</CardTitle>
          <CardDescription>
            The more we know, the sharper your ICP and outreach will be.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="grid gap-5 sm:grid-cols-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="name">Product name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => set("name")(e.target.value)}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="website_url">Website URL</Label>
              <Input
                id="website_url"
                type="url"
                value={form.website_url}
                onChange={(e) => set("website_url")(e.target.value)}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="description">Product description</Label>
              <Textarea
                id="description"
                rows={3}
                value={form.description}
                onChange={(e) => set("description")(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Input
                id="industry"
                value={form.industry}
                onChange={(e) => set("industry")(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pricing_model">Pricing model</Label>
              <Select
                id="pricing_model"
                value={form.pricing_model}
                onChange={(e) => set("pricing_model")(e.target.value)}
              >
                <option value="free">Free</option>
                <option value="one_time">One-time</option>
                <option value="subscription">Subscription</option>
                <option value="usage_based">Usage-based</option>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="monthly_price">Monthly price (USD)</Label>
              <Input
                id="monthly_price"
                type="number"
                min={0}
                value={form.monthly_price}
                onChange={(e) => set("monthly_price")(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="launch_date">Launch date</Label>
              <Input
                id="launch_date"
                type="date"
                value={form.launch_date}
                onChange={(e) => set("launch_date")(e.target.value)}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="target_market">Target market</Label>
              <Input
                id="target_market"
                value={form.target_market}
                onChange={(e) => set("target_market")(e.target.value)}
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="competitors">Competitors</Label>
              <Input
                id="competitors"
                placeholder="Comma-separated"
                value={form.competitors}
                onChange={(e) => set("competitors")(e.target.value)}
              />
            </div>

            <div className="flex gap-2 sm:col-span-2">
              <Button type="submit" variant="brand">
                <Save className="size-4" />
                Save profile
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Generated outputs */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="size-4 text-secondary" />
              Product summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {demoProduct.name} is an AI resume builder for {demoProduct.target_market.toLowerCase()},
              priced at ${demoProduct.monthly_price}/mo. It competes with{" "}
              {demoProduct.competitors.join(", ")} by making polished, ATS-ready
              resumes in minutes.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="size-4 text-secondary" />
              Acquisition plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2 text-sm text-muted-foreground">
              <li>1. Generate your ICP from this profile.</li>
              <li>2. Pull lead sources where job seekers gather.</li>
              <li>3. Launch a cold-email + community campaign.</li>
              <li>4. Track replies through the pipeline to customer #1.</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
