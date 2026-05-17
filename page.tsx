import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, GraduationCap, UsersRound, Briefcase, TrendingUp, Handshake } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/SharedSections";
import { pageImages } from "@/lib/siteData";

export const metadata = {
  title: "BBA (Hons) | Bachelor of Business Administration",
  description:
    "Bachelor of Business Administration at JG University Ahmedabad with industry projects, global exposure, and career-focused learning.",
  keywords: ["BBA Ahmedabad", "Bachelor of Business Administration", "JG University BBA", "Business Degrees in Gujarat"],
  openGraph: {
    title: "BBA (Hons) | JG University",
    description: "Career-focused Bachelor of Business Administration at JG University.",
  },
};

const outcomes = [
  "Build strong foundations in global business, finance, and marketing.",
  "Develop leadership, negotiation, and strategic thinking through live case studies.",
  "Gain hands-on experience via corporate internships and startup incubators.",
  "Prepare for roles in management consulting, financial analysis, and global trade.",
];

const journey = [
  "Business Fundamentals",
  "Financial & Market Analysis",
  "Leadership Seminars",
  "Corporate Internship",
  "Capstone Project",
  "Placements & Startups",
];

const recruiters = [
  "Deloitte", "KPMG", "HDFC Bank", "TCS", "Adani Group", "Reliance"
];

export default function BBAPage() {
  const facts: Array<[LucideIcon, string, string]> = [
    [GraduationCap, "Course Commencement", "2024-25 Academic Year"],
    [Clock, "Duration", "BBA - 3 Years"],
    [UsersRound, "Eligibility", "Qualified Class 12 in any discipline"],
  ];

  return (
    <main id="main-content" className="bg-[#fffaf4]">
      <PageHero
        title="Bachelor of Business Administration"
        kicker="BBA"
        image={pageImages.home}
      />
      
      <section className="section-shell grid gap-8 py-20 md:grid-cols-3">
        {facts.map(([Icon, title, value], i) => (
          <article 
            key={title} 
            className="rounded-md border border-slate-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl opacity-0 animate-fade-in-up"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange-50 text-ruby mb-4">
              <Icon size={34} />
            </div>
            <h2 className="text-xl font-black">{title}</h2>
            <p className="mt-2 font-semibold text-slate-600">{value}</p>
          </article>
        ))}
      </section>

      <section className="bg-white py-20">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="opacity-0 animate-fade-in-up">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-ruby">Career Outcomes</p>
            <h2 className="mt-4 text-balance text-4xl font-black leading-tight md:text-5xl">
              A business degree shaped around global trade and employability.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Our BBA program goes beyond the traditional syllabus. It is designed
              to produce future leaders equipped with practical tools, analytical skills,
              and a deep understanding of market dynamics.
            </p>
            <Link href="/admission" className="mt-8 inline-flex items-center gap-2 rounded-md bg-ruby px-6 py-4 font-black text-white shadow-glow transition hover:-translate-y-1 hover:bg-ink">
              Apply for BBA
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid gap-4">
            {outcomes.map((item, i) => (
              <div 
                key={item} 
                className="flex gap-4 rounded-md border border-slate-100 bg-[#fffaf4] p-5 shadow-sm opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${200 + i * 100}ms` }}
              >
                <CheckCircle2 className="mt-1 shrink-0 text-leaf" size={24} />
                <p className="font-semibold leading-7 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="text-center mb-16">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-ruby">Student Journey</p>
          <h2 className="mt-4 text-balance text-4xl font-black leading-tight md:text-5xl">
            From classroom theory to boardroom reality.
          </h2>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((step, index) => (
            <article key={step} className="group relative rounded-md border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:border-ruby/30">
              <span className="absolute right-6 top-6 text-5xl font-black text-slate-100 transition group-hover:text-ruby/10">
                0{index + 1}
              </span>
              <h3 className="relative z-10 mt-12 text-xl font-black text-ink">{step}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-white">
        <div className="section-shell text-center">
          <p className="text-sm font-black uppercase tracking-[0.24em] text-saffron">Top Recruiters</p>
          <h2 className="mt-4 text-balance text-3xl font-black leading-tight md:text-4xl">
            Our students work at leading global organizations
          </h2>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {recruiters.map((company) => (
              <div key={company} className="flex items-center gap-3 rounded-md bg-white/10 px-6 py-4 backdrop-blur-sm">
                <Briefcase className="text-saffron" size={24} />
                <span className="text-xl font-black tracking-wide">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell grid gap-10 md:grid-cols-3">
          <article className="rounded-md border border-slate-100 p-8 text-center shadow-sm">
            <TrendingUp className="mx-auto text-ruby mb-4" size={32} />
            <h3 className="text-4xl font-black">₹6.5L</h3>
            <p className="mt-2 font-semibold text-slate-600">Average Starting Package</p>
          </article>
          <article className="rounded-md border border-slate-100 p-8 text-center shadow-sm bg-ruby text-white">
            <Handshake className="mx-auto text-saffron mb-4" size={32} />
            <h3 className="text-4xl font-black">100%</h3>
            <p className="mt-2 font-semibold text-white/80">Placement Assistance</p>
          </article>
          <article className="rounded-md border border-slate-100 p-8 text-center shadow-sm">
            <Briefcase className="mx-auto text-ruby mb-4" size={32} />
            <h3 className="text-4xl font-black">50+</h3>
            <p className="mt-2 font-semibold text-slate-600">Industry Partners</p>
          </article>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
