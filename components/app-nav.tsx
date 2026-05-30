import Link from "next/link";
import { Activity, BarChart3, ListChecks } from "lucide-react";

const navItems = [
  { href: "/", label: "Reset", icon: Activity },
  { href: "/protocols", label: "Protocolli", icon: ListChecks },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 }
];

export function AppNav() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-warm/86 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="LI RESET home">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-navy text-sm font-black text-warm">
              LI
            </span>
            <span className="text-sm font-black tracking-[0.16em] text-navy">RESET</span>
          </Link>
          <p className="hidden text-sm font-medium text-charcoal/70 sm:block">
            Mental recovery pratico. 3-7 minuti.
          </p>
        </div>
      </header>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line bg-navy/96 px-3 py-2 backdrop-blur sm:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              href={href}
              key={href}
              className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-md px-2 text-[0.72rem] font-semibold text-warm/78 transition hover:bg-white/10 hover:text-warm"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
