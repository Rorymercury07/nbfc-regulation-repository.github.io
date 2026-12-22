"use client";

import type { ReactNode } from "react";
import { ArrowRight, BookOpen, CalendarDays, CheckCircle2, ChevronDown, FileCheck2, FileSearch, GraduationCap, Landmark, LibraryBig, Scale, Search, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { governanceAmendment2026, governanceAmendmentPdf } from "./new-regulations";

type Area = "home" | "learn" | "regulations" | "coverage" | "establish" | "compliance" | "research";
type Update = {
  id: number;
  title: string;
  category: string;
  layers: string[];
  updated: string;
  summary: string;
  highlights: string[];
};

const panel = "rounded-3xl border border-slate-200 bg-white shadow-sm";

export function RepositoryHome({ updates, query, onQueryChange, onSearch, onNavigate, onOpenUpdate, advisory }: { updates: Update[]; query: string; onQueryChange: (value: string) => void; onSearch: () => void; onNavigate: (area: Area) => void; onOpenUpdate: (id: number) => void; advisory?: ReactNode }) {
  const latestSourceUpdates = [
    { ...governanceAmendment2026, sourceUrl: governanceAmendmentPdf },
    {
      id: 40,
      title: "Guidance on Responsible Adoption of Artificial Intelligence (RAAI Guidance) in the Financial Sector, 2026",
      category: "Governance",
      layers: ["BL", "ML", "UL", "TL"],
      updated: "10 Dec 2026",
      summary: "RBI’s voluntary, principle-based framework helps NBFCs and the wider financial-sector AI ecosystem adopt AI responsibly.",
      highlights: ["Board AI strategy, proportionate risk controls, customer protection, security and independent assurance"],
      sourceUrl: "./sources/rbi-responsible-adoption-of-ai-guidance-2026.pdf",
    },
    {
      id: 39,
      title: "Guidance on Regulatory Principles for Model Risk Management, 2026",
      category: "Governance",
      layers: ["BL", "ML", "UL", "TL"],
      updated: "03 Dec 2026",
      summary: "RBI’s released guidance creates proportionate governance for internal, third-party and AI models throughout their lifecycle.",
      highlights: ["One common framework for BL, ML, UL and TL"],
      sourceUrl: "./sources/rbi-model-risk-management-guidance-2026.pdf",
    },
    {
      id: "term-money-2026",
      title: "Reserve Bank of India (Call, Notice and Term Money Markets) Directions, 2026",
      category: "Markets",
      layers: ["ML", "UL", "HFC"],
      updated: "30 Nov 2026",
      summary: "Creates the current framework for unsecured call, notice and term-money transactions. Eligible NBFCs and HFCs may participate in term money, but Base Layer NBFCs are excluded.",
      highlights: ["Eligible NBFCs/HFCs outside BL may borrow and lend term money; aggregate borrowing is capped at 200% of the previous year-end Net Owned Fund"],
      sourceUrl: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13769&Mode=0",
    },
  ];
  const displayedUpdates = latestSourceUpdates.slice(0, 3);

  return (
    <section className="space-y-6">
      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-[#07182b] text-white shadow-[0_28px_80px_-48px_rgba(2,12,27,.85)]">
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1.15fr)_.85fr] lg:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-cyan-200">Independent regulatory knowledge repository</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-.045em] sm:text-5xl">Understand the NBFC sector. Find the governing rule. Put it into practice.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">A structured starting point for students, lawyers, compliance teams and anyone trying to understand how an Indian NBFC is established, regulated and operated.</p>
            <div className="mt-7 max-w-2xl rounded-2xl border border-white/15 bg-white/[.07] p-2">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={query}
                  onChange={(event) => onQueryChange(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") onSearch();
                  }}
                  aria-label="Search the NBFC regulatory repository"
                  placeholder="Ask a question or search a regulation…"
                  className="h-12 border-white/15 bg-white/10 pl-11 pr-24 text-white placeholder:text-slate-400"
                />
                <button type="button" onClick={onSearch} className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-cyan-200 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-100">
                  Search
                </button>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/[.07] p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-cyan-200">Choose your route</p>
            <div className="mt-4 space-y-3">
              {(
                [
                  ["learn", GraduationCap, "Understand — How an NBFC Works", "Follow business situations, borrower stories and practical examples from set-up to resolution."],
                  ["regulations", LibraryBig, "Library — Find and Apply the Rule", "Start with a legal question, test applicability and reach the governing paragraph and source."],
                  ["compliance", ShieldCheck, "I manage compliance", "Map officers, filings, policies, controls and evidence to the entity profile."],
                ] as const
              ).map(([area, Icon, title, body]) => (
                <button key={area} type="button" onClick={() => onNavigate(area)} className="group flex w-full items-start gap-4 rounded-2xl border border-white/15 bg-slate-950/20 p-4 text-left hover:border-cyan-200/60 hover:bg-white/[.08]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-200/10 text-cyan-100">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{title}</span>
                    <span className="mt-1 block text-sm leading-5 text-slate-300">{body}</span>
                  </span>
                  <ArrowRight className="ml-auto mt-1 size-4 shrink-0 text-cyan-200 transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className={`${panel} p-5 sm:p-8`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Regulatory dashboard</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Three latest regulation copies added</h2>
            <button type="button" onClick={() => onNavigate("coverage")} className="mt-3 inline-flex min-h-9 items-center rounded-lg border border-slate-200 px-3 text-sm font-semibold text-primary hover:bg-slate-50">View all Acts &amp; Regulations</button>
          </div>
          <p className="max-w-lg text-sm leading-6 text-slate-500">This box is limited to the three latest regulation copies added to the repository. Press releases, advisories and case law appear separately below.</p>
        </div>
        <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200">
          {displayedUpdates.map((update) => (
            <article key={update.id} className="grid gap-4 p-5 lg:grid-cols-[150px_minmax(0,1fr)_220px] lg:p-6">
              <div>
                <span className="rounded-full bg-cyan-50 px-2.5 py-1 text-[11px] font-semibold uppercase text-cyan-900">{update.category}</span>
                <p className="mt-3 font-mono text-xs text-slate-500">{update.updated}</p>
                <p className="mt-1 text-xs text-slate-500">Authority: RBI</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold leading-6">{update.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{update.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {update.layers.map((layer) => (
                    <span key={layer} className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600">
                      {layer}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[.12em] text-slate-500">What changed?</p>
                <p className="mt-2 text-sm leading-5 text-slate-700">{update.highlights[0]}. Check the complete direction for conditions and exceptions.</p>
                {typeof update.id === "number" ? (
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    <button type="button" onClick={() => onOpenUpdate(update.id)} className="inline-flex text-sm font-semibold text-primary hover:underline">Read in brief</button>
                    <a href={update.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary hover:underline">Read the regulation</a>
                  </div>
                ) : "sourceUrl" in update ? (
                  <a href={update.sourceUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline">Read the RBI Direction</a>
                ) : (
                  <button type="button" onClick={() => onOpenUpdate(update.id)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                    Open source note <ArrowRight className="size-4" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
        {advisory && (
          <div className="mt-8 border-t border-slate-200 pt-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Latest advisories, RBI releases and case law</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">Recent regulatory, market, cybersecurity and judicial updates</h3>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-500">Each item is labelled so readers can distinguish binding directions, judicial decisions, statistical releases and time-sensitive risk guidance.</p>
            </div>
            <details className="group mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
              <summary className="flex cursor-pointer list-none items-start gap-4 p-5 marker:content-none sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-100 text-cyan-900"><FileCheck2 className="size-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2"><span className="font-semibold text-slate-950">Draft changes to acquisition of NBFC shareholding or control</span><span className="rounded-full bg-cyan-100 px-2 py-0.5 text-[11px] font-semibold text-cyan-950">Draft consultation</span></span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">Released 10 December 2026 · comments invited until 31 December 2026 · not yet an operative amendment</span>
                </span>
                <ChevronDown className="mt-2 size-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180 sm:mt-0" />
              </summary>
              <div className="border-t border-slate-200 bg-white p-5">
                <p className="text-sm leading-6 text-slate-700"><strong className="text-slate-950">What RBI proposes:</strong> a 25% “significant holding” threshold, fit-and-proper assessment of significant shareholders and controllers, prior RBI approval through PRAVAAH, continuous monitoring, change reporting and clearer treatment of direct, indirect and beneficial holdings.</p>
                <p className="mt-3 text-sm leading-6 text-slate-700"><strong className="text-slate-950">Important proposed timelines:</strong> the NBFC would forward an acquirer’s application within 60 days; an unlisted NBFC would give at least 30 days’ public notice after RBI approval; adverse fit-and-proper information would be reported within 30 days; and the proposed transition exercise would run for six months after final issuance.</p>
                <p className="mt-3 text-sm leading-6 text-slate-600"><strong className="text-slate-900">Current-law position:</strong> this is only a draft. Continue using the effective 2025 Acquisition of Shareholding or Control Directions unless and until RBI issues final amendment directions.</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  <button type="button" onClick={() => onOpenUpdate(20)} className="inline-flex text-sm font-semibold text-primary hover:underline">Open the current regulation note</button>
                  <a href="./sources/rbi-draft-acquisition-shareholding-control-amendment-2026.pdf" target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary hover:underline">Read the repository draft PDF</a>
                  <a href="https://www.rbi.org.in/scripts/bs_viewcontent.aspx?Id=5254" target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary hover:underline">Read the draft on RBI’s website</a>
                  <a href="https://rbi.org.in/SCRIPTS/BS_PressReleaseDisplay.aspx?prid=64171" target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary hover:underline">RBI Press Release 2026-2027/1693</a>
                </div>
              </div>
            </details>
            <details className="group mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
              <summary className="flex cursor-pointer list-none items-start gap-4 p-5 marker:content-none sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-900"><Scale className="size-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2"><span className="font-semibold text-slate-950">Secured creditors: Regulation 21A does not impose a 90-day enforcement deadline</span><span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-950">Latest case law</span></span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">NCLT Mumbai · pronounced 16 November 2026 · reported 30 November 2026</span>
                </span>
                <ChevronDown className="mt-2 size-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180 sm:mt-0" />
              </summary>
              <div className="border-t border-slate-200 bg-white p-5">
                <p className="text-sm font-semibold leading-6 text-slate-950">Ms. Palak Swapnil Desai v. ASREC (India) Limited &amp; Anr. — I.A. No. 1545 of 2025 in C.P. (IB) No. 543/MB/2022</p>
                <p className="mt-3 text-sm leading-6 text-slate-700"><strong className="text-slate-950">What the Tribunal held:</strong> Section 52(4) of the IBC allows a secured creditor standing outside liquidation to enforce or realise its security under the applicable law. The IBC does not prescribe a fixed period for completing that enforcement. Regulation 21A’s timelines concern compliance with the payments specified in sub-regulation (2); they are not themselves a deadline to complete enforcement or sale.</p>
                <p className="mt-3 text-sm leading-6 text-slate-700"><strong className="text-slate-950">Important limitation:</strong> this does not make Regulation 21A optional. The 45-day contribution obligation and the 90-day obligation to pay excess realised value remain relevant. Under Regulation 21A(3), non-compliance with those payment requirements can bring the secured asset into the liquidation estate.</p>
                <p className="mt-3 text-sm leading-6 text-slate-600"><strong className="text-slate-900">Application and outcome:</strong> the liquidator, Ms. Palak Swapnil Desai, applied under Section 35 of the IBC for ASREC and IDBI Bank to return the non-relinquished secured assets. The NCLT dismissed the application. The order also discusses Sections 52 and 53 of the IBC, Regulation 21A(2)-(3), and the SARFAESI enforcement process.</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  <a href="./cases/nclt-mumbai-palak-swapnil-desai-v-asrec-india-regulation-21a-2026.pdf" target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary hover:underline">Read the full NCLT judgment</a>
                  <a href="https://www.livelawbiz.com/nclt/secured-creditors-need-not-realise-security-within-90-days-to-avoid-reversion-of-assets-to-liquidation-estate-nclt-mumbai-560584" target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary hover:underline">Read the reported case update</a>
                </div>
              </div>
            </details>
            <details className="group mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
              <summary className="flex cursor-pointer list-none items-start gap-4 p-5 marker:content-none sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-900"><FileSearch className="size-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2"><span className="font-semibold text-slate-950">Sectoral Deployment of Credit by NBFC – October 2026</span><span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-semibold text-blue-950">Latest RBI data release</span></span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">Published 30 November 2026 · market information, not a new compliance rule</span>
                </span>
                <ChevronDown className="mt-2 size-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180 sm:mt-0" />
              </summary>
              <div className="border-t border-slate-200 bg-white p-5">
                <p className="text-sm leading-6 text-slate-700">RBI’s provisional sample shows overall NBFC credit growth of 15.6% year on year. Retail grew 21.2%, services 19.8% and agriculture and allied activities 15.2%, while industry growth slowed to 7.5%.</p>
                <p className="mt-3 text-sm leading-6 text-slate-600"><strong className="text-slate-900">Coverage:</strong> Middle and Upper Layer NBFCs and HFCs representing about 87% of total credit in the stated reference data. Use the figures as portfolio and market context—not as RBI limits or targets.</p>
                <a href="https://www.rbi.org.in/scripts/FS_PressRelease.aspx?fn=2759&prid=64073" target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline">Read RBI Press Release 2026-2027/1595</a>
              </div>
            </details>
            <details className="group mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
              <summary className="flex cursor-pointer list-none items-start gap-4 p-5 marker:content-none sm:items-center">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-100 text-cyan-900"><ShieldCheck className="size-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2"><span className="font-semibold text-slate-950">CSIRT-Fin ADD.2 — revised multi-tool AI-driven attack advisory</span><span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-950">Latest advisory</span></span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">Issued 30 October 2026 · revised IOC copy · restricted technical attachment not hosted publicly</span>
                </span>
                <ChevronDown className="mt-2 size-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180 sm:mt-0" />
              </summary>
              <div className="border-t border-slate-200 bg-white p-3 sm:p-5">{advisory}</div>
            </details>
          </div>
        )}
      </section>
    </section>
  );
}

export function LearnPageGuide({ onNavigate }: { onNavigate: (area: Area) => void }) {
  const chapters = [
    ["01", "Start with the definition", "What an NBFC is, the principal-business test and why it is not a bank."],
    ["02", "Follow the history", "How the sector grew and why regulation moved towards Scale Based Regulation."],
    ["03", "Meet the categories", "ICC, MFI, Factor, P2P, Account Aggregator, HFC, CIC and specialist models."],
    ["04", "See the business work", "Funding, lending, income, risk, customer protection and the complete loan lifecycle."],
    ["05", "Connect concept to law", "Every lesson ends with the direction, clause or connected law that governs it."],
  ];
  return (
    <section className={`${panel} mb-7 overflow-hidden`}>
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Understand — How an NBFC Works</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-.035em]">Learn the business through situations and borrower stories.</h1>
          <p className="mt-4 text-base leading-7 text-slate-600">Follow a fictional NBFC and borrower from setting up the lender through lending, repayment, default, complaints and resolution. This path explains what happens and why; detailed legal analysis stays in the Library.</p>
          <button type="button" onClick={() => onNavigate("regulations")} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Already know the basics? Open the legal library <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="space-y-2">
          {chapters.map(([number, title, body]) => (
            <div key={number} className="grid grid-cols-[44px_1fr] gap-3 rounded-2xl border border-slate-200 p-4">
              <span className="font-mono text-xs font-semibold text-primary">{number}</span>
              <div>
                <h2 className="font-semibold">{title}</h2>
                <p className="mt-1 text-sm leading-5 text-slate-600">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LibraryPageGuide({ onNavigate }: { onNavigate: (area: Area) => void }) {
  return (
    <section className={`${panel} mb-6 p-5 sm:p-8`}>
      <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Library — Find and Apply the Rule</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">Start with a legal question and trace it to the source.</h2>
      <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">Check who the rule applies to, what it requires, which paragraph supports it, when it took effect and whether it has changed.</p>
      <button type="button" onClick={() => onNavigate("coverage")} className="mt-5 inline-flex min-h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90">Coverage Map: Acts &amp; Regulations</button>
    </section>
  );
}

type CoverageStatus = "Covered" | "Partially covered" | "Planned";
type CoverageInstrument = {
  topic: string;
  name: string;
  covers: string;
  relevance: string;
  location: string;
  status: CoverageStatus;
  source: string;
  regulationId?: number;
  recovery?: boolean;
};

export function CoverageMapPage({ onBack, onOpenRegulation, onOpenRecovery }: { onBack: () => void; onOpenRegulation: (id: number) => void; onOpenRecovery: () => void }) {
  const instruments: CoverageInstrument[] = [
    { topic: "Corporate governance", name: "Companies Act, 2013 and MCA Rules", covers: "Company formation, share capital, directors, Board process, accounts, audit and corporate filings.", relevance: "Forms the company-law layer beneath RBI governance requirements for every incorporated NBFC.", location: "Connected-law reference; detailed company-law coverage is being expanded.", status: "Partially covered", source: "https://www.mca.gov.in/content/mca/global/en/acts-rules/ebooks.html" },
    { topic: "Corporate governance", name: "Secretarial Standards", covers: "Standards for Board and general meetings issued by ICSI and recognised under company law.", relevance: "Supports defensible agendas, minutes, resolutions and governance evidence.", location: "Connected-law reference.", status: "Partially covered", source: "https://www.icsi.edu/member/secretarial-standards/" },
    { topic: "Recovery and insolvency", name: "Negotiable Instruments Act, 1881 (including the 2018 Amendment)", covers: "Cheque dishonour, statutory notice, complaint, presumptions, company-officer liability, interim compensation under Section 143A and appellate deposit under Section 148.", relevance: "May provide a Section 138 route when a repayment cheque representing an enforceable liability is dishonoured. The 2018 Amendment added court-controlled interim compensation and appellate-deposit mechanisms.", location: "Borrower Default, Recovery & Resolution hub — NI Act and 2018 Amendment guide.", status: "Covered", source: "https://www.indiacode.nic.in/bitstream/123456789/2189/1/a1881-26.pdf", recovery: true },
    { topic: "Recovery and insolvency", name: "Payment and Settlement Systems Act, 2007", covers: "Payment-system regulation and the Section 25 electronic-funds-transfer dishonour route.", relevance: "Relevant when a qualifying NACH, ECS or other electronic repayment instruction fails for the statutory reasons.", location: "Borrower Default, Recovery & Resolution hub — PSS Act guide.", status: "Covered", source: "https://upload.indiacode.nic.in/showfile?actid=AC_CEN_2_33_00005_200751_1517807326929&filename=a2007-51.pdf&type=actfile", regulationId: 28, recovery: true },
    { topic: "Recovery and insolvency", name: "Insolvency and Bankruptcy Code, 2016", covers: "Corporate insolvency initiation, moratorium, claims, CoC, resolution plans and liquidation.", relevance: "A collective process for eligible corporate debtors; a payment default alone does not commence CIRP.", location: "Borrower Default, Recovery & Resolution hub — IBC source shelf.", status: "Covered", source: "https://ibbi.gov.in/legal-framework/act", recovery: true },
    { topic: "Recovery and insolvency", name: "IBBI CIRP and Liquidation Regulations", covers: "Claims, process conduct, information, plans, asset sales, secured-creditor treatment and distributions.", relevance: "Governs the procedure after the relevant insolvency or liquidation process begins.", location: "Borrower Default, Recovery & Resolution hub — IBC source shelf.", status: "Covered", source: "https://ibbi.gov.in/legal-framework", recovery: true },
    { topic: "Recovery and insolvency", name: "SARFAESI Act, 2002 and applicable Rules", covers: "Enforcement of qualifying security interests without first obtaining an ordinary civil decree.", relevance: "Available only where the NBFC, debt, security and account meet the Act, notifications and Rules.", location: "Borrower Default, Recovery & Resolution hub — secured-enforcement route.", status: "Partially covered", source: "https://www.indiacode.nic.in/indiacode/handle/123456789/2006?view_type=browse", recovery: true },
    { topic: "Recovery and insolvency", name: "Arbitration and Conciliation Act, 1996", covers: "Agreement-based dispute resolution, interim measures, awards and enforcement.", relevance: "May support contractual recovery where the finance documents contain a valid arbitration clause.", location: "Borrower Default, Recovery & Resolution hub — contractual route.", status: "Partially covered", source: "https://www.indiacode.nic.in/handle/123456789/1978?view_type=browse", recovery: true },
    { topic: "Data privacy and technology", name: "Digital Personal Data Protection Act, 2023 and Rules", covers: "Digital personal-data processing, notices, lawful use, safeguards, rights and processor governance.", relevance: "Affects borrower, employee, partner and vendor data handled by an NBFC and its service providers.", location: "Connected-law reference; detailed rule mapping is being expanded.", status: "Partially covered", source: "https://www.indiacode.nic.in/bitstream/123456789/22037/1/a2023-22.pdf" },
    { topic: "Data privacy and technology", name: "Information Technology Act, 2000 and CERT-In directions", covers: "Electronic records, cyber incidents, security duties, log retention and incident reporting.", relevance: "Works alongside RBI cyber and technology directions for NBFC systems and outsourced services.", location: "Technology and cybersecurity regulation details.", status: "Partially covered", source: "https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf", regulationId: 31 },
    { topic: "Data privacy and technology", name: "RBI technology, cybersecurity and digital-payment directions", covers: "IT governance, resilience, assurance, access, monitoring, incident response and payment controls.", relevance: "Applicability depends on the NBFC's layer, size, activity and whether it issues covered payment products.", location: "Regulatory Library — technology regulation details.", status: "Covered", source: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13592", regulationId: 31 },
    { topic: "Governance and control functions", name: "RBI NBFC Governance Second Amendment Directions, 2026", covers: "CCO and HIA appointments, compliance risk assessment and testing, risk-based internal audit, risk committees and CRO thresholds.", relevance: "Effective 1 April 2027. Includes covered Base Layer NBFCs, with distinct triggers for the board-level RMC and CRO.", location: "Regulatory Library — Governance amendment.", status: "Covered", source: governanceAmendmentPdf, regulationId: governanceAmendment2026.id },
    { topic: "Data privacy and technology", name: "RBI Responsible Adoption of AI Guidance, 2026", covers: "AI strategy, risk tiering, lifecycle controls, third-party AI, customer protection, security, resilience and independent assurance.", relevance: "A voluntary and proportionate reference for NBFCs and other entities involved in AI-enabled financial services; it complements rather than replaces binding law.", location: "Regulatory Library — Responsible Adoption of Artificial Intelligence.", status: "Covered", source: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13782&Mode=0", regulationId: 40 },
    { topic: "Financial crime", name: "Prevention of Money-laundering Act, 2002 and PML Rules", covers: "Money-laundering offences and the statutory customer-due-diligence and reporting framework.", relevance: "Underpins KYC, beneficial-ownership, record-keeping and FIU-IND reporting duties.", location: "Regulatory Library — KYC / AML.", status: "Covered", source: "https://fiuindia.gov.in/files/AML_Legislation/pmla_2002.html", regulationId: 9 },
    { topic: "Financial crime", name: "RBI KYC Directions", covers: "Customer identification, risk categorisation, beneficial ownership, ongoing due diligence and reporting controls.", relevance: "Core onboarding and monitoring framework for regulated NBFC relationships.", location: "Regulatory Library — KYC / AML detail.", status: "Covered", source: "https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=11566", regulationId: 9 },
    { topic: "Financial crime", name: "Voluntary Aadhaar e-KYC through CKYCR", covers: "Ministry of Finance notification S.O. 6891(E) of 21 December 2026 authorises CERSAI, acting as CKYCR, to use Aadhaar e-KYC for demographic verification with consent.", relevance: "Customers can use alternative identification. NBFCs continue to follow the RBI KYC Directions for due diligence and downloading CKYCR records.", location: "Regulatory Library — KYC / AML detail.", status: "Covered", source: "https://www.gazettetracker.com/g/CG-DL-E-21122026-278979", regulationId: 9 },
    { topic: "Foreign investment", name: "Foreign Exchange Management Act, 1999 and FDI policy", covers: "Cross-border capital, ownership, pricing, reporting and sectoral conditions.", relevance: "Relevant where the NBFC has or proposes foreign ownership, investment or cross-border transactions.", location: "Connected-law reference; detailed NBFC foreign-investment guide is planned.", status: "Planned", source: "https://dpiit.gov.in/foreign-direct-investment/foreign-direct-investment-policy" },
    { topic: "Credit information", name: "Credit Information Companies (Regulation) Act, 2005", covers: "Credit-information companies, membership, information sharing, access, correction and confidentiality.", relevance: "Supports NBFC bureau reporting and borrower correction/complaint processes.", location: "Regulatory Library — Credit Information Reporting.", status: "Covered", source: "https://www.indiacode.nic.in/handle/123456789/2058?view_type=browse", regulationId: 12 },
    { topic: "Consumer protection", name: "Consumer Protection Act, 2019", covers: "Consumer rights, unfair practices, product/service complaints and consumer commissions.", relevance: "May apply to borrower complaints alongside contractual and RBI conduct requirements.", location: "Connected-law reference; RBI conduct detail is separately covered.", status: "Partially covered", source: "https://www.indiacode.nic.in/bitstream/123456789/15256/1/a2019-35.pdf" },
    { topic: "Consumer protection", name: "RBI Fair Practices, conduct and Internal Ombudsman directions", covers: "Disclosures, fair treatment, recovery conduct, complaints, internal review and escalation.", relevance: "Sets the customer-facing conduct framework; exact applicability varies by direction.", location: "Regulatory Library and Learn module: Complaints & the Internal Ombudsman.", status: "Covered", source: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13573", regulationId: 29 },
    { topic: "NBFC framework", name: "Reserve Bank of India Act, 1934", covers: "RBI's statutory authority and the principal legal framework for NBFC registration and regulation.", relevance: "The parent statute for NBFC registration, supervision, directions and enforcement.", location: "Regulatory Library — Registration & Scale Based Regulation.", status: "Covered", source: "https://www.indiacode.nic.in/bitstream/123456789/2398/1/A1934-02.pdf", regulationId: 1 },
    { topic: "NBFC framework", name: "Scale Based Regulation and consolidated NBFC Directions", covers: "Registration, category, layer, prudential, governance, conduct, reporting and activity-specific requirements.", relevance: "The central operating rule set for determining what applies to a particular NBFC.", location: "Regulatory Library — indexed direction-by-direction.", status: "Covered", source: "https://rbi.org.in/scripts/NotificationUser.aspx?Mode=0&Id=13539", regulationId: 1 },
  ];
  const topics = [...new Set(instruments.map((item) => item.topic))];
  const statusClass: Record<CoverageStatus, string> = {
    Covered: "bg-emerald-100 text-emerald-900",
    "Partially covered": "bg-amber-100 text-amber-950",
    Planned: "bg-slate-200 text-slate-700",
  };
  return (
    <section className="space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-[#07182b] p-6 text-white shadow-sm sm:p-9">
        <button type="button" onClick={onBack} className="text-sm font-semibold text-cyan-200 hover:text-white">Back to Regulatory Library</button>
        <p className="mt-7 text-xs font-semibold uppercase tracking-[.16em] text-cyan-200">Coverage index</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">Coverage Map: Acts &amp; Regulations</h1>
        <p className="mt-4 max-w-4xl text-base leading-7 text-slate-300">Get a quick view of the laws and regulatory materials covered in this repository. Select a source or detail link to open its legal text, NBFC relevance, practical explanation and related materials.</p>
        <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-white/10 px-3 py-1.5">41 indexed regulations and reference sources</span>
          <span className="rounded-full bg-white/10 px-3 py-1.5">Latest source copy added: 10 Dec 2026</span>
          <span className="rounded-full bg-white/10 px-3 py-1.5">Coverage map reviewed: 04 Dec 2026</span>
        </div>
      </header>
      <div className="space-y-5">
        {topics.map((topic) => (
          <section key={topic} className={`${panel} overflow-hidden`}>
            <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-7"><h2 className="text-lg font-semibold">{topic}</h2></div>
            <div className="divide-y divide-slate-200">
              {instruments.filter((item) => item.topic === topic).map((item) => (
                <article key={item.name} className="grid gap-4 p-5 sm:p-7 lg:grid-cols-[minmax(220px,.8fr)_minmax(0,1.2fr)_220px]">
                  <div>
                    <h3 className="font-semibold leading-6">{item.name}</h3>
                    <span className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass[item.status]}`}>{item.status}</span>
                  </div>
                  <div className="space-y-3 text-sm leading-6 text-slate-600">
                    <p><strong className="text-slate-950">What it covers:</strong> {item.covers}</p>
                    <p><strong className="text-slate-950">NBFC relevance:</strong> {item.relevance}</p>
                    <p><strong className="text-slate-950">Where to read:</strong> {item.location}</p>
                  </div>
                  <div className="flex flex-col items-start gap-2 lg:items-stretch">
                    <a href={item.source} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-primary hover:bg-slate-50">Official source</a>
                    {item.recovery ? <button type="button" onClick={onOpenRecovery} className="inline-flex min-h-10 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90">Open recovery hub</button> : item.regulationId ? <button type="button" onClick={() => onOpenRegulation(item.regulationId!)} className="inline-flex min-h-10 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90">Open library detail</button> : null}
                    <p className="mt-1 text-xs leading-5 text-slate-500">Status checked 04 Dec 2026</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

export function ConnectedLawsGuide({ onOpenRegulation, onOpenCoverage, onOpenGrievance, recoveryOnly = false }: { onOpenRegulation: (id: number) => void; onOpenCoverage: () => void; onOpenGrievance: () => void; recoveryOnly?: boolean }) {
  const connected = [
    ["Data privacy", "DPDP Act and Rules"],
    ["Cybersecurity", "IT Act, CERT-In directions and RBI technology rules"],
    ["Corporate governance", "Companies Act, MCA Rules and Secretarial Standards"],
    ["Financial crime", "PMLA, PML Rules and RBI KYC framework"],
    ["Recovery and insolvency", "RBI resolution, IBC/CIRP, liquidation, arbitration and SARFAESI where applicable"],
    ["Foreign investment", "FEMA, FDI policy and RBI requirements"],
    ["Credit information", "CICRA and RBI reporting rules"],
    ["Consumer protection", "Consumer Protection Act and RBI conduct directions"],
  ];
  const recoveryRoutes = [
    {
      situation: "Loan instalments are unpaid; the account may become stressed or NPA",
      laws: "RBI IRACP prudential norms and the RBI framework for resolution of stressed assets",
      conditions: "Start with the contractual due date, days past due, borrower-wise classification and the directions applicable to the NBFC and exposure. A resolution must fit the applicable framework and Board-approved policy.",
      process: "Track DPD and SMA indicators → classify and provide correctly → assess viability and a permitted resolution → monitor or move to lawful recovery.",
      documents: "Loan ledger, DPD report, classification and provision workings, viability note, approvals, resolution agreement and monitoring evidence.",
      regulationId: 3,
    },
    {
      situation: "A cheque issued towards repayment is returned unpaid",
      laws: "Negotiable Instruments Act, 1881 — Sections 138–142, with Sections 143A and 148 inserted by the 2018 Amendment",
      conditions: "The cheque must represent a legally enforceable debt or liability and the presentation, notice, payment-opportunity, limitation and jurisdiction conditions must be satisfied. The 2018 mechanisms operate only through a court order and are not automatic recovery amounts.",
      process: "Present within validity → demand notice within 30 days of bank information → allow 15 days from receipt → assess complaint within the Section 142 period.",
      documents: "Loan documents, statement of account, cheque, return memo, notice, service proof, authority and limitation tracker.",
      target: "#ni-act-cheque-dishonour",
    },
    {
      situation: "A NACH, ECS or other electronic repayment instruction is dishonoured",
      laws: "Payment and Settlement Systems Act, 2007 — Section 25",
      conditions: "The transfer must have been initiated for a legally enforceable debt, under the system provider's procedure, and returned for insufficiency or exceeding the arranged amount. The statutory notice conditions must be met.",
      process: "Confirm the Section 25 return reason and system record → written demand within 30 days of bank information → allow 15 days from receipt → obtain legal review before a complaint.",
      documents: "Mandate or instruction, system-provider records, bank return communication, underlying debt records, notice, service proof and authorisation.",
      target: "#pss-act-electronic-dishonour",
    },
    {
      situation: "The loan is secured and the lender is considering enforcement against security",
      laws: "SARFAESI Act, 2002 and the Security Interest (Enforcement) Rules, where applicable",
      conditions: "The NBFC must be a qualifying/notified secured creditor and the debt, security interest, account and asset must satisfy the Act, applicable notification, exclusions and Rules.",
      process: "Verify eligibility and security perfection → classify as required → issue the statutory demand → consider objections → use only a legally available enforcement measure.",
      documents: "Security and title documents, CERSAI record, classification evidence, demand and service proof, valuation, possession/sale records and approvals.",
      source: "https://www.indiacode.nic.in/indiacode/handle/123456789/2006?view_type=browse",
    },
    {
      situation: "A corporate borrower may be insolvent",
      laws: "Insolvency and Bankruptcy Code, CIRP Regulations and Liquidation Regulations",
      conditions: "Confirm the debtor's legal form, financial debt and default, creditor status, notified minimum default and whether a collective insolvency process is appropriate. CIRP begins only on NCLT admission.",
      process: "Evaluate the section 7 case → file and seek admission → observe the moratorium → submit claims and participate through the CoC → resolution plan or liquidation.",
      documents: "Finance and security documents, default and information-utility evidence, account statements, authorisation, claim forms, CoC records and plan/liquidation materials.",
      target: "#ibc-source-shelf",
    },
    {
      situation: "There is a contractual dispute or recovery claim",
      laws: "Loan agreement, Arbitration and Conciliation Act, civil/commercial procedure and limitation law",
      conditions: "Check the dispute clause, governing law, jurisdiction, limitation, notice requirements and whether another proceeding or moratorium restricts the proposed action.",
      process: "Issue the contractual notice → preserve and quantify the claim → use negotiation, arbitration or court recovery as legally available → enforce the settlement, award or decree.",
      documents: "Executed agreement, notices, statements, evidence of breach, arbitration/jurisdiction clause, authority, claim calculation and limitation record.",
      source: "https://www.indiacode.nic.in/handle/123456789/1978?view_type=browse",
    },
  ];
  return (
    <section className={`${panel} ${recoveryOnly ? "p-5 sm:p-8" : "mt-8 p-5 sm:p-8"}`}>
      {!recoveryOnly && <>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-sm font-semibold">The library also connects RBI directions to other laws.</p><p className="mt-1 text-xs leading-5 text-slate-500">Open the coverage map to see what is fully explained, partly covered or planned.</p></div>
          <button type="button" onClick={onOpenCoverage} className="inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-primary hover:bg-slate-50">Coverage Map: Acts &amp; Regulations</button>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {connected.map(([title, body]) => (
            <div key={title} className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">{body}</p>
            </div>
          ))}
        </div>
      </>}
      <section id="recovery-insolvency" className={recoveryOnly ? "" : "mt-7 scroll-mt-24 border-t border-slate-200 pt-7"}>
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Central recovery hub</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">Borrower Default, Recovery &amp; Resolution</h3>
        <p className="mt-3 max-w-5xl text-sm leading-7 text-slate-600">Start with the borrower and the default—not with a favourite remedy. The routes below have different eligibility rules, notices, forums and timelines. They may also be affected by a moratorium, court order, restructuring standstill or another legal restriction.</p>

        <div className="mt-6 rounded-2xl border border-cyan-200 bg-cyan-50 p-5">
          <p className="font-semibold text-cyan-950">Choose a recovery route</p>
          <p className="mt-2 text-sm leading-6 text-cyan-950/85">Identify five things before acting: <strong>borrower type</strong> (individual, firm or company), <strong>payment method</strong> (cheque, NACH/ECS or transfer), <strong>security</strong> and its perfection, <strong>default stage</strong> (early stress, NPA, recall or enforcement), and <strong>other proceedings</strong>—especially any IBC moratorium or pending resolution process.</p>
        </div>

        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex sm:items-center sm:justify-between sm:gap-5">
          <p className="text-sm leading-6 text-amber-950"><strong>Keep customer complaints separate.</strong> Recovery &amp; Resolution addresses unpaid debt and enforcement. Customer Grievance Redressal addresses complaints about service, charges, conduct or decisions.</p>
          <button type="button" onClick={onOpenGrievance} className="mt-3 inline-flex min-h-9 shrink-0 items-center rounded-lg border border-amber-300 px-3 text-sm font-semibold text-amber-950 hover:bg-amber-100 sm:mt-0">Open grievance process</button>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-2">
          {recoveryRoutes.map((route) => (
            <details key={route.situation} className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 open:bg-white">
              <summary className="flex cursor-pointer list-none items-start gap-3 marker:content-none">
                <span className="min-w-0 flex-1"><span className="block font-semibold leading-6 text-slate-950">{route.situation}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{route.laws}</span></span>
                <ChevronDown className="mt-1 size-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-4 space-y-3 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">
                <p><strong className="text-slate-950">Conditions for use:</strong> {route.conditions}</p>
                <p><strong className="text-slate-950">Process / timeline:</strong> {route.process}</p>
                <p><strong className="text-slate-950">Related documents:</strong> {route.documents}</p>
                {route.regulationId ? <button type="button" onClick={() => onOpenRegulation(route.regulationId!)} className="font-semibold text-primary hover:underline">Open the RBI regulation detail</button> : route.target ? <a href={route.target} className="font-semibold text-primary hover:underline">Open the detailed guide below</a> : route.source ? <a href={route.source} target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">Open the governing Act</a> : null}
              </div>
            </details>
          ))}
        </div>

        <section id="ibc-source-shelf" className="mt-8 scroll-mt-24 border-t border-slate-200 pt-7">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">IBC source shelf</p>
          <h4 className="mt-2 text-xl font-semibold tracking-tight">Corporate insolvency resolution and liquidation</h4>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">A payment default does not itself start CIRP. Confirm the corporate debtor, financial debt, default, threshold, forum and strategy, then use the latest official text. Source status checked 04 December 2026.</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
          {[
            {
              title: "Insolvency and Bankruptcy Code, 2016",
              status: "Parent Act; IBBI records the 2026 Amendment Act",
              body: "Sections 7-10 govern initiation; section 14 the moratorium; sections 21, 30-31 the CoC and plan; section 33 liquidation.",
              url: "https://ibbi.gov.in/legal-framework/act",
            },
            {
              title: "IBBI CIRP Regulations, 2016",
              status: "Official consolidated copy amended up to 30 Oct 2026",
              body: "Public announcement, creditor claims, CoC procedure, information, valuation, resolution plans and process records.",
              url: "https://ibbi.gov.in/uploads/legalframwork/e02981ba61996ccfde25af57218f5025.pdf",
            },
            {
              title: "IBBI Liquidation Process Regulations, 2016",
              status: "Official consolidated copy amended up to 22 Sep 2026",
              body: "Liquidator's process, claims, secured-creditor choices, asset sales, distributions and dissolution. The uploaded 02 Jan 2026 copy is not the latest consolidation.",
              url: "https://ibbi.gov.in/uploads/legalframwork/f0b29d02169e66fcc397525cf7241b94.pdf",
            },
            {
              title: "IBBI PPIRP Regulations, 2021",
              status: "Official consolidated listing amended up to 02 Jun 2026",
              body: "A separate pre-packaged process for eligible corporate MSMEs with the required approvals; it is not ordinary CIRP.",
              url: "https://ibbi.gov.in/uploads/legalframwork/03e8006cec891f97d8a97adda4ec54f9.pdf",
            },
          ].map((source) => (
            <article key={source.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <a href={source.url} target="_blank" rel="noreferrer" className="text-sm font-semibold leading-6 text-primary hover:underline">{source.title}</a>
              <p className="mt-1 text-xs font-semibold leading-5 text-slate-600">{source.status}</p>
              <p className="mt-2 text-xs leading-5 text-slate-500">{source.body}</p>
            </article>
          ))}
          </div>
        </section>
      </section>
      <section id="ni-act-cheque-dishonour" className="mt-8 scroll-mt-24 border-t border-slate-200 pt-8">
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Recovery and Enforcement · Legal reference</p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-4xl">
            <h3 className="text-2xl font-semibold tracking-tight">Negotiable Instruments Act, 1881 — Cheque Dishonour, Section 138 and the 2018 Amendment</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">For an NBFC, this law becomes relevant when a cheque given towards repayment is returned unpaid. Section 138 can provide a criminal-law remedy only where the cheque represents a legally enforceable debt or liability and every statutory condition is met. A missed EMI or returned cheque does not automatically create an offence. The Negotiable Instruments (Amendment) Act, 2018 inserted Sections 143A and 148; it did not replace the Section 138 notice and complaint process.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a href="./sources/negotiable-instruments-act-1881.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-primary hover:bg-slate-50">Repository Act copy</a>
            <a href="./sources/negotiable-instruments-amendment-act-2018.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-primary hover:bg-slate-50">2018 Amendment copy</a>
            <a href="https://www.indiacode.nic.in/bitstream/123456789/2189/1/a1881-26.pdf" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90">Current official text</a>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-blue-950">
          <p className="font-semibold">Security cheque: the practical rule</p>
          <p className="mt-2 text-sm leading-7">Calling a cheque a “security cheque” does not by itself keep it outside Section 138. The key question is whether an enforceable repayment amount had become due when the cheque was presented. A cheque should not be presented before the secured instalment or loan amount matures, and the account records must show the amount actually due.</p>
        </div>

        <div className="mt-5 rounded-2xl border border-cyan-200 bg-cyan-50 p-5 text-cyan-950">
          <p className="font-semibold">What changed through the 2018 Amendment?</p>
          <p className="mt-2 text-sm leading-7">The Negotiable Instruments (Amendment) Act, 2018 added two court-controlled mechanisms. Under <strong>Section 143A</strong>, the trial court may order interim compensation of up to 20% of the cheque amount in the specified trial stages. Under <strong>Section 148</strong>, an appellate court may order a drawer appealing a conviction to deposit at least 20% of the fine or compensation awarded by the trial court. These provisions supplement the existing cheque-dishonour process; they do not make payment automatic merely because a cheque has been returned.</p>
          <p className="mt-2 text-sm leading-7">The ordered amount is generally payable or depositable within 60 days, with a further extension of up to 30 days for sufficient cause. If the drawer is acquitted, the relevant amount may have to be repaid with interest at the RBI bank rate in accordance with the applicable provision.</p>
        </div>

        <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-slate-950">
              <tr><th className="border-b border-slate-200 p-4 font-semibold">Provision</th><th className="border-b border-slate-200 p-4 font-semibold">What it means for an NBFC</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr><td className="p-4 align-top font-semibold">Section 138</td><td className="p-4 leading-6 text-slate-600">Creates an offence in specified cheque-dishonour cases involving a legally enforceable debt or liability, provided presentation, notice and payment-opportunity conditions are satisfied. The stated punishment is imprisonment up to two years, fine up to twice the cheque amount, or both.</td></tr>
              <tr><td className="p-4 align-top font-semibold">Section 139</td><td className="p-4 leading-6 text-slate-600">Presumes, unless rebutted, that the holder received the cheque towards a debt or liability. It helps the holder, but does not remove the need to prove the statutory process and preserve the underlying loan records.</td></tr>
              <tr><td className="p-4 align-top font-semibold">Section 141</td><td className="p-4 leading-6 text-slate-600">Where the drawer is a company, liability may extend to the company and persons who were in charge of and responsible for its business when the offence occurred. Other officers may be liable where consent, connivance or neglect is proved. Every director is not automatically liable merely because of title.</td></tr>
              <tr><td className="p-4 align-top font-semibold">Section 142</td><td className="p-4 leading-6 text-slate-600">Requires a written complaint by the payee or holder in due course, sets the filing period and identifies the competent court and territorial jurisdiction.</td></tr>
              <tr><td className="p-4 align-top font-semibold">Section 143A — inserted in 2018</td><td className="p-4 leading-6 text-slate-600">Allows the trial court, at the stages specified in the section, to order interim compensation not exceeding 20% of the cheque amount. Payment is due within 60 days of the order, extendable by up to 30 days for sufficient cause. Acquittal triggers the statutory repayment rule with RBI bank-rate interest.</td></tr>
              <tr><td className="p-4 align-top font-semibold">Section 148 — inserted in 2018</td><td className="p-4 leading-6 text-slate-600">Allows the appellate court, when the drawer appeals a conviction, to order a deposit of at least 20% of the fine or compensation awarded by the trial court. It is additional to any interim compensation under Section 143A and follows the statutory payment, release and repayment conditions.</td></tr>
              <tr><td className="p-4 align-top font-semibold">Section 147</td><td className="p-4 leading-6 text-slate-600">Makes offences under the Act compoundable, allowing a legally recorded settlement of the offence.</td></tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_.85fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Section 138 process</p>
            <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {[
                ["1. Present the cheque", "Section 138 refers to six months or the cheque's validity period, whichever is earlier. RBI reduced cheque validity to three months from the instrument date, so the operational presentation window is three months."],
                ["2. Send the demand notice", "Send a written demand notice within 30 days after the NBFC receives information from the bank that the cheque was returned unpaid."],
                ["3. Allow 15 days for payment", "The drawer has 15 days from receipt of the notice to pay. The Section 138 cause of action arises only if payment is not made within that period."],
                ["4. File within the complaint period", "Section 142 ordinarily allows one month from the date the cause of action arises. A court may consider delay where sufficient cause is shown."],
              ].map(([title, body]) => (
                <li key={title} className="grid gap-2 py-4 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-5">
                  <p className="font-semibold text-slate-950">{title}</p>
                  <p className="text-sm leading-6 text-slate-600">{body}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Records to preserve</p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
              <li>• Loan agreement, sanction terms and repayment schedule</li>
              <li>• Account statement and calculation of the legally due amount</li>
              <li>• Cheque image/details and authority under which it was collected</li>
              <li>• Bank return memo and date the NBFC received it</li>
              <li>• Demand notice, dispatch proof, delivery/service evidence and dates</li>
              <li>• Board delegation or power of attorney for the authorised complainant</li>
              <li>• Dated legal review and complaint-filing tracker</li>
            </ul>
          </aside>
        </div>

        <div className="mt-7 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="font-semibold text-emerald-950">What Section 138 can do</p>
            <p className="mt-2 text-sm leading-6 text-emerald-950/85">Provide a specific statutory remedy for a qualifying dishonoured cheque, alongside contractual, civil, arbitration or security-enforcement remedies that may otherwise be available.</p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <p className="font-semibold text-amber-950">What it does not do</p>
            <p className="mt-2 text-sm leading-6 text-amber-950/85">Turn every default, missed EMI or cheque return into a prosecution. The debt, cheque purpose, amount due, presentation, notice, service, limitation, jurisdiction and authorised complainant all need account-specific review.</p>
          </div>
        </div>

        <div className="mt-7 rounded-2xl border border-slate-200 p-5">
          <p className="font-semibold">Procedure note</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">Some consolidated copies of the Act still reproduce references to the Code of Criminal Procedure, 1973. The Bharatiya Nagarik Suraksha Sanhita, 2023 came into force on 1 July 2024. Before issuing a notice or filing a complaint, counsel should verify the current procedural law, transition/savings rules and the latest binding judgments.</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a href="https://rbi.org.in/commonman/english/scripts/Notification.aspx?Id=961" target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:underline">RBI: three-month cheque validity</a>
            <a href="./sources/negotiable-instruments-amendment-act-2018.pdf" target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:underline">Negotiable Instruments (Amendment) Act, 2018</a>
            <a href="https://api.sci.gov.in/supremecourt/2022/12508/12508_2022_2_1501_38899_Judgement_11-Oct-2022.pdf" target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:underline">Supreme Court: security cheque principle</a>
            <a href="https://www.indiacode.nic.in/bitstream/123456789/21920/1/the_bharatiya_nagarik_suraksha_sanhita%2C_2023.pdf" target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary hover:underline">BNSS, 2023</a>
          </div>
        </div>
        <p className="mt-5 text-xs leading-5 text-slate-500">General regulatory information only. A Section 138 notice or complaint should be reviewed against the facts and current law by the NBFC's legal team or counsel.</p>
      </section>
      <section id="pss-act-electronic-dishonour" className="mt-8 scroll-mt-24 border-t border-slate-200 pt-8">
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Recovery and Enforcement · Electronic repayment</p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-4xl">
            <h3 className="text-2xl font-semibold tracking-tight">Payment and Settlement Systems Act, 2007 — Section 25</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">Section 25 deals with a qualifying electronic funds-transfer instruction that cannot be executed because the payer's account has insufficient funds or the instruction exceeds the amount arranged with the bank. For an NBFC, it may be relevant to a repayment instruction such as NACH or ECS, but only when the statutory conditions are satisfied.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button type="button" onClick={() => onOpenRegulation(28)} className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-primary hover:bg-slate-50">Open library detail</button>
            <a href="https://upload.indiacode.nic.in/showfile?actid=AC_CEN_2_33_00005_200751_1517807326929&filename=a2007-51.pdf&type=actfile" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90">Read the official Act</a>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-5"><p className="font-semibold">The debt</p><p className="mt-2 text-sm leading-6 text-slate-600">The transfer must have been initiated to discharge, wholly or partly, a legally enforceable debt or liability.</p></div>
          <div className="rounded-2xl border border-slate-200 p-5"><p className="font-semibold">The instruction</p><p className="mt-2 text-sm leading-6 text-slate-600">It must have been initiated in accordance with the relevant procedural guidelines issued by the system provider.</p></div>
          <div className="rounded-2xl border border-slate-200 p-5"><p className="font-semibold">The return reason</p><p className="mt-2 text-sm leading-6 text-slate-600">Section 25 focuses on insufficiency of funds or the instruction exceeding the amount arranged with the bank—not every failed debit or technical rejection.</p></div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_.85fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Section 25 process — keep separate from cheque cases</p>
            <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {[
                ["1. Verify the electronic return", "Confirm the mandate or transfer instruction, the system provider's procedure and the precise bank return reason. There is no cheque-presentation step to copy into this timeline."],
                ["2. Confirm the enforceable liability", "Reconcile the instruction to the instalment or other amount legally due and preserve the underlying loan and account records."],
                ["3. Send the written demand", "The beneficiary must issue written demand within 30 days after receiving information from the bank about the dishonour."],
                ["4. Allow 15 days for payment", "The payer has 15 days from receipt of the notice to make payment. Failure after this period is part of the statutory trigger."],
                ["5. Review the complaint route", "Before filing, review Section 25(5), Section 28 and the current provisions of Chapter XVII of the NI Act, as amended, that apply so far as the circumstances admit. The 2018 additions should be considered where legally relevant, but do not assume every cheque-specific rule applies identically."],
              ].map(([title, body]) => (
                <li key={title} className="grid gap-2 py-4 sm:grid-cols-[210px_minmax(0,1fr)] sm:gap-5"><p className="font-semibold text-slate-950">{title}</p><p className="text-sm leading-6 text-slate-600">{body}</p></li>
              ))}
            </ol>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Evidence to preserve</p>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
              <li>• Executed loan and repayment documents</li>
              <li>• NACH/ECS mandate or other electronic instruction</li>
              <li>• System-provider submission and response records</li>
              <li>• Bank communication and exact return reason</li>
              <li>• Statement and calculation of the amount legally due</li>
              <li>• Demand notice, dispatch and service evidence</li>
              <li>• Authorisation and dated legal limitation review</li>
            </ul>
          </aside>
        </div>
        <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="font-semibold text-amber-950">Do not merge the amended NI Act and PSS Act timelines</p>
          <p className="mt-2 text-sm leading-6 text-amber-950/85">Both routes contain a 30-day demand-notice step and a 15-day payment opportunity, but they begin from different instruments and statutory conditions. A cheque case requires analysis of the NI Act as currently amended, including the 2018 additions where relevant; an electronic-transfer case requires the Section 25 analysis, system records and the qualifying electronic return reason.</p>
          <a href="https://www.rbi.org.in/scripts/FAQDisplay.aspx?Id=73" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-amber-950 underline underline-offset-2">Read RBI's PSS Act FAQs</a>
        </div>
      </section>
      <p className="mt-4 text-xs leading-5 text-slate-500">Status labels distinguish current, amended, superseded and historical material. Educational explanations do not replace the binding source.</p>
    </section>
  );
}

export function EstablishJourney({ onOpenRegulation }: { onOpenRegulation: (id: number) => void }) {
  const steps = [
    ["01", "Choose the activity and category", "Describe the products, customers, funding and revenue. Then test whether the proposal belongs in ICC, MFI, Factor, P2P, AA, HFC, CIC or another specialist category.", ["Business model note", "Product and customer map", "Category conclusion"]],
    ["02", "Test entry eligibility", "Check the principal-business criteria, registration exemptions, Net Owned Fund, ownership, management experience and category-specific conditions.", ["Perimeter analysis", "NOF calculation", "Promoter and director profile"]],
    ["03", "Incorporate and prepare the company", "Set up the company, constitutional objects, capital, governance structure and evidence needed for the regulatory application.", ["Certificate and constitutional documents", "Ownership chart", "Board and governance plan"]],
    ["04", "Prepare the RBI application", "Build a consistent application pack: business plan, financial projections, fit-and-proper material, systems, policies, staffing and source-of-funds evidence.", ["Application narrative", "Three-year projections", "Policy and system readiness pack"]],
    ["05", "Navigate PRAVAAH", "Choose the correct application, upload readable documents, answer clarifications precisely and preserve the submission and tracking record.", ["Portal checklist", "Clarification log", "Submission acknowledgement"]],
    ["06", "Become operationally ready", "Read the Certificate of Registration and conditions, then activate KYC, customer conduct, risk, accounting, cyber, complaints, outsourcing and reporting controls before launch.", ["CoR condition register", "Compliance calendar", "Launch-readiness sign-off"]],
  ] as const;
  return (
    <section className="space-y-6">
      <header className="rounded-3xl border border-slate-200 bg-[#07182b] p-6 text-white shadow-sm sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-cyan-200">Establish an NBFC</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">From business idea to regulatory readiness</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">A practical path through category selection, entry requirements, incorporation, RBI registration, PRAVAAH and post-registration readiness.</p>
      </header>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className={`${panel} divide-y divide-slate-200 overflow-hidden`}>
          {steps.map(([number, title, body, evidence]) => (
            <details key={number} className="group p-5 open:bg-slate-50 sm:p-6" open={number === "01"}>
              <summary className="flex cursor-pointer list-none items-start gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-mono text-xs font-semibold text-white">{number}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold">{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">{body}</span>
                </span>
                <ChevronDown className="ml-auto mt-1 size-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="ml-[52px] mt-4 rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[.12em] text-slate-500">Evidence to prepare</p>
                <ul className="mt-3 space-y-2">
                  {evidence.map((item) => (
                    <li key={item} className="flex gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
        <aside className="space-y-4">
          <div className={`${panel} p-5`}>
            <FileCheck2 className="size-5 text-primary" />
            <h2 className="mt-3 text-lg font-semibold">PRAVAAH readiness check</h2>
            <ul className="mt-4 space-y-3 text-sm leading-5 text-slate-600">
              {["Select the correct entity and application type.", "Keep names, shareholding and numbers consistent across every attachment.", "Upload readable, signed and current documents.", "Track clarification ownership and response dates.", "Preserve acknowledgements and the complete final submission."].map(
                (item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
            <strong>Verify before acting.</strong> Entry, exemption and NOF requirements differ by category and can change. Confirm the latest direction and application instructions.
          </div>
          <button type="button" onClick={() => onOpenRegulation(1)} className="flex w-full items-center justify-between rounded-2xl bg-primary p-4 text-left text-sm font-semibold text-white hover:bg-primary/90">
            Open Registration & SBR <ArrowRight className="size-4" />
          </button>
        </aside>
      </div>
    </section>
  );
}

export function CompliancePageGuide({ onNavigate }: { onNavigate: (area: Area) => void }) {
  const lifecycle = [
    {
      number: "01",
      cadence: "Incorporation and entry",
      forms: "INC-20A · DIR-3 KYC · RBI CoR · ADT-1",
      explanation: "Set up the company, its directors and auditor, then obtain the RBI registration required for the proposed NBFC activity. These are not recurring filings in the same way as a monthly return; they are entry and set-up requirements.",
      owner: "Promoters, Company Secretary / secretarial team, legal and compliance",
    },
    {
      number: "02",
      cadence: "Weekly",
      forms: "DNBS09 CRILC-RDB · HFC liquidity reporting where applicable",
      explanation: "High-frequency supervisory reporting applies only to specified entities. For example, the RBI return directory lists DNBS09 as a weekly return for relevant ML / UL entities and specified BL ICCs, MFIs and Factors with assets of ₹500 crore or more; the exact scope and borrower threshold must still be tested.",
      owner: "Regulatory reporting, finance, treasury and compliance review",
    },
    {
      number: "03",
      cadence: "Monthly",
      forms: "DNBS04B · DNBS08 CRILC · NBS-6 · GST 3B · ECB-2 · CTR · CKYCR · NeSL",
      explanation: "This bucket combines RBI reporting with tax, foreign-borrowing, AML/KYC and information-utility work. Each item has a different trigger; a single generic ‘monthly compliance’ owner is not enough.",
      owner: "Finance, tax, AML operations, treasury, credit operations and compliance",
    },
    {
      number: "04",
      cadence: "Quarterly",
      forms: "DNBS01–03 · DNBS04A · NBS-7 · 26Q · DNBS11–12 CIC · DNBS13–14",
      explanation: "Quarter-end reporting commonly draws from the general ledger, prudential calculations, public-deposit data and credit-information systems. Reconcile the figures before submission and retain the filed copy and acknowledgement.",
      owner: "Finance / regulatory reporting, credit bureau team and compliance review",
    },
    {
      number: "05",
      cadence: "Half-yearly",
      forms: "MSME-1 (where the statutory trigger is met)",
      explanation: "Half-yearly corporate filings depend on the company’s facts. Confirm the statutory trigger and current filing cycle instead of copying an old calendar entry. BEN-1 is event-driven, while the FLA return is ordinarily part of the annual foreign-investment cycle.",
      owner: "Company Secretary, finance and FEMA / foreign-investment owner",
    },
    {
      number: "06",
      cadence: "Annual",
      forms: "AOC-4 · MGT-7 · ITR · DNBS10 SAC · NBS-4 · GSTR-9 · FLA where applicable",
      explanation: "Annual filings close the financial and governance cycle. Audited numbers, Board approvals and the regulatory return must agree, with differences investigated before filing.",
      owner: "Board, finance, statutory audit, tax, secretarial and compliance",
    },
    {
      number: "07",
      cadence: "Event-based",
      forms: "CHG-1 · MGT-14 · PAS-3 · BEN-1 · FC-GPR · STR · CERSAI",
      explanation: "These obligations arise because something happened—a charge, Board or shareholder decision, allotment, foreign investment, suspicious transaction or security-interest event. A calendar alone will not catch them; the business must notify the control owner when the trigger occurs.",
      owner: "Transaction owner plus legal, secretarial, AML, operations and compliance",
    },
  ];

  const workstreams = [
    [Landmark, "RBI and DNBS", "Supervisory returns, prudential information, CRILC and category-specific reporting."],
    [FileCheck2, "MCA and Companies Act", "Corporate, director, auditor, charge, allotment and beneficial-ownership filings."],
    [ShieldCheck, "AML, FIU-IND and KYC", "CTR / STR governance, CKYCR processes, sanctions screening and supporting records."],
    [CalendarDays, "Tax and GST", "Income-tax, withholding-tax and GST returns relevant to the company and its transactions."],
    [Scale, "FEMA and foreign funding", "Foreign investment, external commercial borrowing and related reporting where triggered."],
    [FileSearch, "Security interests and NeSL", "CERSAI registration and information-utility processes linked to lending and enforcement."],
  ];

  const trackerFields = [
    "Exact obligation and governing source",
    "Why it applies to this NBFC",
    "Reference date, due date and frequency",
    "Preparer, reviewer and accountable owner",
    "Form, return, portal and submission route",
    "Input data and reconciliation controls",
    "Filed copy, acknowledgement and supporting evidence",
    "Delay, rejection or breach escalation and closure",
  ];

  return (
    <section className={`${panel} mb-5 overflow-hidden`}>
      <header className="bg-[#07182b] p-6 text-white sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-cyan-200">NBFC Compliance Hub</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-[-.035em] sm:text-4xl">Every filing, return and event your NBFC must actively manage.</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">Build one working view across RBI / DNBS, MCA, tax, GST, FEMA, CERSAI, NeSL and AML / FIU-IND. Start with applicability, then assign the owner, due date, control and proof of completion.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-5">
          {[["7", "Compliance stages"], ["45+", "Items in the source hub"], ["14", "DNBS return series"], ["Weekly", "Highest cadence"], ["Event", "Trigger monitoring"]].map(([value, label]) => (
            <div key={label}>
              <p className="text-xl font-semibold text-white">{value}</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </header>

      <div className="border-b border-amber-200 bg-amber-50 px-6 py-4 sm:px-8">
        <p className="text-sm leading-6 text-amber-950"><strong>Do not file from a generic list.</strong> “45+ compliance items” describes the source hub, not a universal checklist for every NBFC. Category, SBR layer, deposit status, asset size, funding, products and transaction triggers decide what actually applies. <a href="#identity-card" className="font-semibold underline underline-offset-2">Build the NBFC identity first.</a></p>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Compliance lifecycle</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-.025em]">From incorporation to recurring and event-driven filings</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-500">Open a stage to understand the listed forms, the control logic and likely ownership.</p>
        </div>

        <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {lifecycle.map((item) => (
            <details key={item.number} className="group px-4 py-1 open:bg-slate-50/70 sm:px-5">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-4 marker:content-none">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 font-mono text-xs font-semibold text-primary">{item.number}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-slate-950">{item.cadence}</span>
                  <span className="mt-1 block text-sm leading-5 text-slate-500">{item.forms}</span>
                </span>
                <ChevronDown className="size-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="grid gap-4 border-t border-slate-200 py-5 sm:grid-cols-[1.35fr_.65fr]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.1em] text-slate-500">What this stage means</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{item.explanation}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.1em] text-slate-500">Likely operating owners</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{item.owner}</p>
                </div>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-10 grid gap-8 xl:grid-cols-[1.05fr_.95fr]">
          <section>
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Obligation map</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-.025em]">Six workstreams, one controlled calendar</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {workstreams.map(([Icon, title, body]) => {
                const IconComponent = Icon as typeof CalendarDays;
                return (
                  <div key={title as string} className="rounded-2xl border border-slate-200 p-4">
                    <IconComponent className="size-5 text-primary" />
                    <h3 className="mt-3 font-semibold text-slate-950">{title as string}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{body as string}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Minimum tracker fields</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-.025em]">A due-date list is not a compliance system</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">For every applicable item, record enough information to explain the conclusion, complete the work and prove it later.</p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {trackerFields.map((field, index) => (
                <li key={field} className="flex gap-3 text-sm leading-5 text-slate-700">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white font-mono text-[11px] font-semibold text-primary ring-1 ring-slate-200">{index + 1}</span>
                  {field}
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="mt-10 border-t border-slate-200 pt-8">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Model risk governance</p>
          <div className="mt-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <h2 className="text-xl font-semibold text-slate-950">RBI’s model-risk framework applies across every NBFC layer</h2>
                <p className="mt-2 text-sm leading-6 text-slate-700">The released 3 December 2026 guidance requires Board oversight, a model inventory, risk tiering, independent validation and human control for internal, third-party and AI models.</p>
                <p className="mt-2 text-xs leading-5 text-slate-600"><strong>Applicability in paragraphs 4–6:</strong> BL, ML, UL and TL under one common, proportionate framework.</p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-2"><a href="./sources/rbi-model-risk-management-guidance-2026.pdf" target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary hover:underline">Read the full RBI guidance (PDF)</a><a href="https://rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64113" target="_blank" rel="noreferrer" className="inline-flex text-sm font-semibold text-primary hover:underline">View the RBI press release</a></div>
            </div>
          </div>
        </section>

        <section className="mt-10 border-t border-slate-200 pt-8">
          <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">How the hub should be used</p>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {[
              ["1", "Profile", "Confirm NBFC type, layer, deposit status, assets, funding and activities."],
              ["2", "Verify", "Open the current official source and confirm the form, trigger and deadline."],
              ["3", "Operate", "Assign preparer and reviewer, reconcile the data and submit through the correct portal."],
              ["4", "Evidence", "Retain approval, working papers, filed copy, acknowledgement and closure of exceptions."],
            ].map(([number, title, body]) => (
              <div key={number} className="rounded-2xl border border-slate-200 p-4">
                <span className="font-mono text-xs font-semibold text-primary">{number}</span>
                <h3 className="mt-2 font-semibold text-slate-950">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">Reference framework based on the “NBFC Compliance Hub” source file (BRM Compliance Calendars 2026). Verify every requirement against the current RBI, MCA, FIU-IND, CBDT, GSTN and other official source before filing. For RBI return names, frequency and entity-wise scope, use the <a href="https://www.rbi.org.in/scripts/BS_Listofallreturns.aspx" target="_blank" rel="noreferrer" className="font-semibold text-primary hover:underline">official RBI return directory</a>.</p>
        </section>
      </div>
    </section>
  );
}

export function ResearchPageGuide({ onNavigate }: { onNavigate: (area: Area) => void }) {
  const tools = [
    [Search, "Search the primary library", "Start with the issue, then filter by category, layer and status.", "regulations"],
    [Scale, "Compare BL, ML and UL", "Separate universal duties from layer-specific thresholds and governance.", "regulations"],
    [FileCheck2, "Use a compliance checklist", "Translate a direction into action, owner, frequency and evidence.", "compliance"],
    [BookOpen, "Decode technical language", "Open the learning modules and glossary before applying the clause.", "learn"],
  ] as const;
  return (
    <section className={`${panel} p-5 sm:p-8`}>
      <p className="text-xs font-semibold uppercase tracking-[.14em] text-primary">Research & Resources</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-.035em]">Choose the research tool that matches the question.</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">Use the repository as a path: understand the issue, locate the authoritative source, test applicability and record the practical conclusion.</p>
      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {tools.map(([Icon, title, body, area]) => (
          <button key={title} type="button" onClick={() => onNavigate(area)} className="group rounded-2xl border border-slate-200 p-5 text-left hover:border-primary/30 hover:bg-slate-50">
            <Icon className="size-5 text-primary" />
            <h2 className="mt-4 font-semibold group-hover:text-primary">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
              Open tool <ArrowRight className="size-3.5" />
            </span>
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase text-slate-500">1 · Understand</p>
          <p className="mt-2 text-sm">Define the issue and missing facts.</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase text-slate-500">2 · Research</p>
          <p className="mt-2 text-sm">Find the controlling source and clause.</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase text-slate-500">3 · Implement</p>
          <p className="mt-2 text-sm">Assign the action, owner, date and evidence.</p>
        </div>
      </div>
    </section>
  );
}
