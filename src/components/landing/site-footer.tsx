import { Logo } from "@/components/logo";
import { brand } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 text-center md:flex-row md:text-left">
        <div>
          <Logo variant="light" />
          <p className="mt-2 text-sm text-slate-400">{brand.tagline}</p>
        </div>
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
