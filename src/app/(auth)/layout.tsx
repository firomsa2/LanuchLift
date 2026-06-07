import Link from "next/link";

import { Logo } from "@/components/logo";
import { brand } from "@/lib/brand";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-gradient p-12 text-white lg:flex">
        <div className="bg-brand-radial absolute inset-0" />
        <Link href="/" className="relative">
          <Logo variant="light" />
        </Link>
        <div className="relative">
          <h2 className="text-3xl font-bold leading-tight">
            From Launch Day to your{" "}
            <span className="text-gradient-brand">First Paying Customer</span>
          </h2>
          <p className="mt-4 max-w-md text-slate-300">{brand.promise}</p>
        </div>
        <p className="relative text-sm text-slate-400">
          © {new Date().getFullYear()} {brand.name}
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Link href="/">
              <Logo />
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
