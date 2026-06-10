import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-gradient">
      {/* Sky-blue radial glow + grid */}
      <div className="absolute inset-0 bg-brand-radial" />
      <div className="bg-grid absolute inset-0 opacity-[0.15]" />

      <div className="container relative flex flex-col items-center py-24 text-center md:py-32">
        <Badge variant="accent" className="mb-6 animate-fade-up gap-1.5">
          <Sparkles className="size-3.5" />
          AI-powered customer acquisition
        </Badge>

        <h1 className="max-w-4xl animate-fade-up text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          From Launch Day to your{" "}
          <span className="text-gradient-brand">First Paying Customer</span>
        </h1>

        <p
          className="mt-6 max-w-2xl animate-fade-up text-lg text-slate-300"
          style={{ animationDelay: "80ms" }}
        >
          We don&apos;t sell marketing tools. Tell us about your product and our
          team discovers, contacts, and converts your first customers for you —
          in 30–60 days after launch. You just track the progress.
        </p>

        <div
          className="mt-10 flex animate-fade-up flex-col items-center gap-3 sm:flex-row"
          style={{ animationDelay: "160ms" }}
        >
          <Button asChild variant="brand" size="lg">
            <Link href="/sign-up">
              Get your first customer
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          >
            <a href="#how-it-works">See how it works</a>
          </Button>
        </div>

        <p
          className="mt-6 animate-fade-up text-sm text-slate-400"
          style={{ animationDelay: "240ms" }}
        >
          No credit card required · Built for founders with a live product and zero leads
        </p>
      </div>
    </section>
  );
}
