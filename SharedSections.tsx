import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { contact, programmeDirectory } from "@/lib/siteData";

export function CTASection() {
  return (
    <section className="section-shell py-16">
      <div className="relative overflow-hidden rounded-md bg-ruby p-8 text-white shadow-glow md:p-12">
        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-white/70">
              Admissions Open
            </p>
            <h2 className="mt-3 max-w-3xl text-balance text-4xl font-black md:text-5xl">
              Start building a future-ready career at JG University.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/82">
              Explore programmes, talk to admissions, and choose a learning path
              connected to technology, business, research, and real-world work.
            </p>
          </div>
          <Link
            href="/admission"
            className="inline-flex w-fit items-center gap-2 rounded-md bg-white px-6 py-4 font-black text-ruby transition hover:-translate-y-1"
          >
            Apply Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-ink py-16 text-white">
      <div className="section-shell">
        <div className="mb-16 columns-1 gap-8 md:columns-2 lg:columns-3 xl:columns-4">
          {programmeDirectory.slice(0, 8).map((group) => (
            <div key={group.school} className="mb-10 break-inside-avoid">
              <h2 className="text-base font-black text-white">{group.school}</h2>
              <div className="mt-5 grid gap-4">
                {group.courses.map(([title, subtitle, href]) => (
                  <Link key={title} href={href} className="group block">
                    <span className="block text-sm font-bold text-white/82 transition group-hover:text-saffron">
                      {title}
                    </span>
                    <span className="mt-1 block text-xs font-semibold text-white/45 transition group-hover:text-white/80">
                      {subtitle}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="border-t border-white/10 pt-12">
          <h2 className="mb-8 text-lg font-black text-white">Contact Information</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-ruby" size={24} />
              <div>
                <p className="font-bold">Campus</p>
                <p className="mt-2 text-sm leading-6 text-white/68">
                  {contact.address}
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Mail className="mt-1 shrink-0 text-ruby" size={24} />
              <div>
                <p className="font-bold">Official Email-ID</p>
                <a href={`mailto:${contact.email}`} className="mt-2 block text-sm text-white/68 transition hover:text-saffron">
                  {contact.email}
                </a>
                <a href={`mailto:${contact.admissionEmail}`} className="block text-sm text-white/68 transition hover:text-saffron">
                  {contact.admissionEmail}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="mt-1 shrink-0 text-ruby" size={24} />
              <div>
                <p className="font-bold">Phone Number</p>
                <p className="mt-2 text-sm text-white/68">
                  {contact.phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs font-semibold text-white/45 md:flex-row">
          <p>Copyright ©2026 JG University All Rights Reserved</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white">Terms and Conditions</Link>
            <span className="text-white/20">|</span>
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
          </div>
          <p>Powered by: Next.js & Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
