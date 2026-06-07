import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section id="pricing" className="container py-24">
      <div className="relative overflow-hidden rounded-3xl bg-brand-gradient px-8 py-16 text-center md:px-16">
        <div className="bg-brand-radial absolute inset-0" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your product is live. Where are your customers?
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Stop guessing. Let LaunchLift find them, write the outreach, and help you
            close your first paying customer.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="brand" size="lg">
              <Link href="/sign-up">
                Start free
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#features">Explore features</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
