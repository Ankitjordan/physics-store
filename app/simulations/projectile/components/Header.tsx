import React from "react";
import Link from "next/link";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
}

/**
 * Server Component: Top navigation and branding bar
 */
export default function Header({
  title = "PROJECTILE SIMULATION",
  subtitle,
  backHref = "/",
  backLabel = "← Home",
}: HeaderProps) {
  return (
    <header className="h-14 border-b-2 border-black bg-white px-6 flex items-center justify-between z-20 shadow-sm shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-4 h-4 rounded-full border-2 border-black bg-white" />
        <Link href="/projectile" className="hover:opacity-80 transition-opacity">
          <h1 className="font-mono text-base tracking-wider uppercase text-black font-extrabold flex items-center gap-2">
            <span>{title}</span>
            {subtitle && (
              <span className="text-xs px-2 py-0.5 rounded border border-black bg-zinc-100 font-semibold normal-case text-zinc-700">
                {subtitle}
              </span>
            )}
          </h1>
        </Link>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href={backHref}
          className="text-xs font-mono font-bold px-3 py-1.5 rounded border-2 border-black bg-white hover:bg-zinc-100 transition-colors shadow-[2px_2px_0px_#000]"
        >
          {backLabel}
        </Link>
      </div>
    </header>
  );
}
