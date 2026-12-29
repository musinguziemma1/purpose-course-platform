import Link from "next/link";
import { ArrowRight, LogIn, Mail, MapPin, Phone, UserPlus } from "lucide-react";
import { PRINCIPLES } from "@/lib/media";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/site/brand-logo";
import { PrincipleIcon } from "@/components/site/principle-icon";
import { buttonVariants } from "@/components/ui/button";

const ACCOUNT_LINKS = [
  { href: "/signup", label: "Apply for a student account", icon: UserPlus },
  { href: "/login", label: "Sign in to your portal", icon: LogIn },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 ink-grid opacity-25" aria-hidden />
      <div className="shell relative py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <BrandLogo plate className="h-11 w-11 rounded-xl" />
              <div>
                <p className="font-serif text-lg font-semibold tracking-tight">PURPOSE COURSE</p>
                <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-gold">
                  Discover · Clarify · Live · Impact
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/65">
              From purpose discovery to kingdom impact — you were born for significance. A 15-week journey of
              teaching, reflection and community, rooted in five purpose principles.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {PRINCIPLES.map((principle) => (
                <span key={principle.name} className="group relative">
                  <PrincipleIcon icon={principle.icon} accent={principle.accent} size="sm" />
                  <span className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-paper px-2 py-1 text-[10px] font-semibold text-navy group-hover:block">
                    {principle.name}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
              {[
                { href: "/course", label: "Programme catalogue" },
                { href: "/blog", label: "Purpose journal" },
                { href: "/resources", label: "Downloadable resources" },
                { href: "/bookstore", label: "Purpose bookstore" },
                { href: "/community", label: "Live community" },
                { href: "/about", label: "Our story & team" },
                { href: "/contact", label: "Contact the faculty" },
                { href: "/search", label: "Search the platform" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Principles</p>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
              {PRINCIPLES.map((principle) => (
                <li key={principle.name}>
                  <Link href={`/blog?category=${principle.name.toLowerCase()}`} className="transition-colors hover:text-gold">
                    {principle.name} — {principle.question}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-paper/70">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="min-w-0 break-words">
                  ssenyondolex@gmail.com
                  <br />
                  schoolofpurposeandleadership@gmail.com
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>+256 708 376 997</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>Kampala, Uganda · Online worldwide</span>
              </li>
            </ul>
            <div className="mt-6 rounded-xl border border-gold/25 bg-white/[0.06] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Begin your journey</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">
                Reserve a place for the next cohort. It&rsquo;s an interest list, so no payment is needed today.
              </p>
              <Link href="/course#enrol" className={cn(buttonVariants({ variant: "gold" }), "mt-4 w-full")}>
                Join the next cohort
                <ArrowRight aria-hidden />
              </Link>
              <ul className="mt-2 text-sm">
                {ACCOUNT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center gap-2.5 text-paper/80 underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold"
                    >
                      <item.icon aria-hidden className="h-4 w-4 shrink-0 text-gold" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Purpose Course & The School of Purpose and Leadership. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <Link href="/blog" className="hover:text-gold">Journal</Link>
            <Link href="/privacy" className="hover:text-gold">Privacy</Link>
            <span>Built for the next generation of purposeful leaders.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
