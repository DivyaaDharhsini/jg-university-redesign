"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { discoverLinks, mediaLinks, navItems, programmeDirectory } from "@/lib/siteData";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/92 backdrop-blur-xl animate-slide-down">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="JG University home">
          <span className="grid h-12 w-12 place-items-center rounded-md bg-ruby text-xl font-black text-white shadow-glow">
            JG
          </span>
          <span>
            <span className="block text-sm font-bold uppercase tracking-[0.18em] text-ruby">
              JG University
            </span>
            <span className="block text-xs font-semibold text-slate-500">
              Excellence by choice
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className={`whitespace-nowrap text-sm font-bold transition hover:text-ruby focus:outline-none focus-visible:ring-2 focus-visible:ring-ruby ${
                  pathname === item.href ? "text-ruby" : "text-slate-700"
                }`}
              >
                {item.label}
              </Link>
              {item.label === "Programmes" && <ProgrammesMegaMenu />}
              {item.label === "Discover Us" && <MegaList title="About JG" items={discoverLinks} />}
              {item.label === "Media" && <MegaList title="Stories & Updates" items={mediaLinks} />}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <label className="flex h-11 items-center gap-2 rounded-md border border-slate-300 px-3 text-slate-500">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search</span>
            <input
              className="w-24 bg-transparent text-sm outline-none placeholder:text-slate-400"
              placeholder="Search..."
            />
          </label>
          <Link
            href="/admission"
            className="rounded-md bg-saffron px-5 py-3 text-sm font-black text-ink transition hover:-translate-y-0.5 hover:bg-ruby hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-ruby"
          >
            Admission
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <Link
            href="/admission"
            className="rounded-md bg-saffron px-4 py-3 text-sm font-black text-ink"
          >
            Admission
          </Link>
          <button
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-md border border-slate-200 bg-white"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="section-shell grid gap-1 py-6" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-2 py-3 text-2xl font-semibold ${
                  pathname === item.href ? "text-ruby" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <label className="mt-3 flex h-12 items-center gap-2 rounded-md border border-slate-300 px-3 text-slate-500">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Search</span>
              <input className="w-full bg-transparent outline-none" placeholder="Search..." />
            </label>
          </nav>
        </div>
      )}
    </header>
  );
}

function ProgrammesMegaMenu() {
  return (
    <div className="invisible absolute -left-[10vw] top-8 w-[85vw] max-w-7xl rounded-md border border-slate-100 bg-white p-8 opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:opacity-100 lg:-left-[15vw] xl:-left-[20vw]">
      <div className="columns-1 gap-8 md:columns-3 lg:columns-4 xl:columns-5">
        {programmeDirectory.map((schoolGroup) => (
          <div key={schoolGroup.school} className="mb-8 break-inside-avoid">
            <h3 className="mb-4 text-base font-black text-ink">{schoolGroup.school}</h3>
            <div className="grid gap-4">
              {schoolGroup.courses.map(([title, subtitle, href]) => (
                <Link key={title} href={href} className="group/link block">
                  <span className="block text-sm font-semibold text-slate-700 transition group-hover/link:text-ruby">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">
                    {subtitle}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MegaList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="invisible absolute left-1/2 top-8 w-72 -translate-x-1/2 rounded-md border border-slate-100 bg-white p-5 opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100">
      <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-sea">{title}</p>
      <div className="grid gap-2">
        {items.map((item) => (
          <span key={item} className="text-sm font-semibold text-slate-700">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
