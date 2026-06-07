import { Rocket } from "lucide-react";

import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";

/**
 * Brand wordmark. Sky-blue rocket mark on Emerald → Sky gradient text.
 * `variant="light"` for use on the dark navy footer / hero.
 */
export function Logo({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "light";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-bold", className)}>
      <span className="grid size-8 place-items-center rounded-lg bg-secondary text-secondary-foreground shadow-sm">
        <Rocket className="size-4" />
      </span>
      <span
        className={cn(
          "text-lg tracking-tight",
          variant === "light" ? "text-white" : "text-foreground"
        )}
      >
        {brand.name}
        <span className="text-secondary">.</span>
      </span>
    </span>
  );
}
