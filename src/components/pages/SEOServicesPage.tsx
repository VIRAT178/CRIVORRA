import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  Code2,
  Compass,
  FileText,
  Gauge,
  Globe,
  Layers,
  Link2,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { SeoHead } from '../common/SeoHead';
import { SEO_SERVICES_SEO } from '../../seo/routes';

interface SEOServicesPageProps {
  onOpenProjectPlanner: () => void;
}

interface PillarItem {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  accent: string;
}

interface DeliverableGroup {
  title: string;
  description: string;
}

interface WorkflowStep {
  step: string;
  phase: string;
  title: string;
  description: string;
  outputs: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

const SEO_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Technical SEO',
    description:
      'Clean crawlability, indexation hygiene, Core Web Vitals performance, canonical architecture, and structured semantic signals.',
    href: '#technical-seo',
    icon: Code2,
    accent: 'from-[#0066FF] to-[#00D2FF]',
  },
  {
    number: '02',
    title: 'On-Page SEO',
    description:
      'Search-intent keyword mapping, service page copy structuring, heading hierarchy, metadata clarity, and strategic internal linking.',
    href: '#on-page-seo',
    icon: FileText,
    accent: 'from-[#7928CA] to-[#0066FF]',
  },
  {
    number: '03',
    title: 'Off-Page & Link Building',
    description:
      'White-hat authority building through editorial outreach, digital PR placements, competitor gap analysis, and brand mention reclamation.',
    href: '#off-page-seo',
    icon: Link2,
    accent: 'from-[#FF0080] to-[#7928CA]',
  },
  {
    number: '04',
    title: 'Local SEO & GBP',
    description:
      'Google Business Profile optimization, local map pack visibility, consistent directory citations, and localized landing page structure.',
    href: '#local-seo',
    icon: MapPin,
    accent: 'from-[#FF5E1E] to-[#FF0080]',
  },
];

const TECHNICAL_SEO_ITEMS: DeliverableGroup[] = [
  {
    title: 'Crawlability & Indexation Control',
    description:
      'Audit robots.txt directives, XML sitemaps, status codes, and crawl depth so search engines focus on your highest-value pages.',
  },
  {
    title: 'Canonicalization & URL Hygiene',
    description:
      'Eliminate duplicate-content dilution, trailing-slash inconsistencies, and parameter conflicts with clean canonical tags and redirects.',
  },
  {
    title: 'Core Web Vitals & Speed Optimization',
    description:
      'Diagnose LCP, INP, and CLS bottlenecks across desktop and mobile to improve both user experience and search quality signals.',
  },
  {
    title: 'Mobile-First Rendering & JavaScript SEO',
    description:
      'Ensure critical headings, copy, metadata, and internal links render cleanly for Googlebot smartphone without client-side blind spots.',
  },
  {
    title: 'Structured Data & Semantic Clarity',
    description:
      'Validate JSON-LD entity signals and clean HTML semantics so search engines accurately interpret your brand, services, and FAQs.',
  },
  {
    title: 'Site Architecture & Migration Safety',
    description:
      'Plan taxonomy, breadcrumb paths, and 301 redirect maps before launches or redesigns to protect existing organic equity.',
  },
];

const ON_PAGE_ITEMS: DeliverableGroup[] = [
  {
    title: 'Search Intent & Keyword Clustering',
    description:
      'Group commercial, informational, and local queries by buyer intent so each page targets a clear topic without cannibalization.',
  },
  {
    title: 'Title Tags, Meta Descriptions & H1–H3 Hierarchy',
    description:
      'Craft accurate, click-worthy search snippets and logical heading structures that reinforce topical relevance for users and crawlers.',
  },
  {
    title: 'Service & Landing Page Optimization',
    description:
      'Refine page copy, value propositions, trust signals, and conversion paths so organic visitors become qualified enquiries.',
  },
  {
    title: 'Internal Linking & Hub-and-Spoke Flow',
    description:
      'Connect supporting articles, service pages, and core conversion pages with descriptive anchor text that distributes page authority.',
  },
  {
    title: 'Content Gap & Refresh Strategy',
    description:
      'Identify underperforming pages and unaddressed customer questions, updating existing assets before creating redundant content.',
  },
  {
    title: 'Image, Alt Text & UX Readability',
    description:
      'Optimize media naming, descriptive alt attributes, scannable layouts, and clear calls to action across every breakpoint.',
  },
];

const OFF_PAGE_ITEMS: DeliverableGroup[] = [
  {
    title: 'Competitor Backlink Gap Analysis',
    description:
      'Benchmark referring domains, editorial placements, and topical authority signals against the competitors outranking you today.',
  },
  {
    title: 'Relevance-First Editorial Outreach',
    description:
      'Earn placements on legitimate industry publications, partner resources, and curated roundups rather than low-quality link networks.',
  },
  {
    title: 'Digital PR & Linkable Asset Strategy',
    description:
      'Develop practical guides, checklists, and original viewpoints that attract organic citations from writers and sector communities.',
  },
  {
    title: 'Anchor Text & Link Profile Governance',
    description:
      'Maintain natural, brand-weighted anchor ratios and monitor referring domain quality to keep your backlink profile resilient to algorithm updates.',
  },
  {
    title: 'Unlinked Brand Mention Reclamation',
    description:
      'Locate existing mentions of your brand across relevant websites and request attribution links back to priority pages.',
  },
];

const LOCAL_SEO_ITEMS: DeliverableGroup[] = [
  {
    title: 'Google Business Profile Setup & Optimization',
    description:
      'Configure primary and secondary categories, service descriptions, business hours, attributes, and high-trust media updates.',
  },
  {
    title: 'Local Map Pack & Proximity Relevance',
    description:
      'Align on-site location signals with Google Business Profile categories to improve visibility in local search and Google Maps.',
  },
  {
    title: 'NAP Consistency & Local Citations',
    description:
      'Audit Name, Address, and Phone consistency across authoritative regional and industry directories to remove conflicting business records.',
  },
  {
    title: 'Review Generation & Response Frameworks',
    description:
      'Build repeatable customer feedback workflows and structured response guidelines that strengthen trust and local conversion rates.',
  },
  {
    title: 'Location & Service-Area Landing Pages',
    description:
      'Create genuinely useful, locally relevant landing pages tailored to the cities or service territories you actively serve.',
  },
];

const SEO_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    phase: 'Diagnose',
    title: 'Technical Audit & Baseline Discovery',
    description:
      'We inspect Google Search Console data, crawl logs, indexation status, Core Web Vitals, and existing analytics to pinpoint what holds organic visibility back.',
    outputs: ['Crawl & Index Audit', 'Search Console Review', 'Priority Fix Backlog'],
  },
  {
    step: '02',
    phase: 'Architect',
    title: 'Keyword, Intent & Site Mapping',
    description:
      'We map high-intent commercial and local queries to existing or planned pages, defining clean URL structures and eliminating topic overlap.',
    outputs: ['Intent-Mapped Keyword Plan', 'Page-by-Page Target Map', 'Internal Link Blueprint'],
  },
  {
    step: '03',
    phase: 'Optimize',
    title: 'Technical & On-Page Execution',
    description:
      'We implement or guide engineering fixes for speed, canonicals, metadata, headings, schema clarity, and conversion-focused page content.',
    outputs: ['Metadata & Heading Updates', 'Technical Remediation', 'Conversion Copy Refinement'],
  },
  {
    step: '04',
    phase: 'Expand',
    title: 'Local Signals & Authority Building',
    description:
      'We strengthen Google Business Profile visibility, clean up local citations, and execute targeted outreach for relevant, editorial backlinks.',
    outputs: ['GBP Optimization', 'Citation Alignment', 'Editorial Link Acquisition'],
  },
  {
    step: '05',
    phase: 'Measure',
    title: 'Reporting & Continuous Iteration',
    description:
      'We track impressions, non-branded clicks, index coverage, local actions, and lead conversions in Search Console and GA4 to guide each next sprint.',
    outputs: ['Search Console Insights', 'Conversion Attribution', 'Next-Sprint Roadmap'],
  },
];

const WHY_CRIVORRA_POINTS = [
  {
    icon: Code2,
    title: 'Engineering-Led Technical Execution',
    description:
      'Because CRIVORRA builds modern web applications alongside digital growth systems, we understand routing, rendering, Core Web Vitals, and clean markup from the inside out.',
  },
  {
    icon: Layers,
    title: 'SEO Connected to Your Full Funnel',
    description:
      'Search traffic only matters when it converts. We align SEO landing pages with brand positioning, analytics tracking, and clear enquiry pathways.',
  },
  {
    icon: ShieldCheck,
    title: 'Strict White-Hat Sustainability',
    description:
      'No automated spam, doorway pages, or risky link schemes. Every optimization is built to endure search quality guidelines and core algorithm updates.',
  },
  {
    icon: BarChart3,
    title: 'Transparent Search Console & GA4 Visibility',
    description:
      'You retain full ownership of your Search Console property, analytics, and Google Business Profile, with clear reporting focused on qualified visibility and leads.',
  },
];

const SEO_FAQS: FAQItem[] = [
  {
    question: 'How long does it take to see measurable results from SEO?',
    answer:
      'Technical fixes and on-page improvements can begin influencing crawlability and impressions within weeks, while competitive keyword rankings and compounding organic traffic typically build over 3 to 6 months depending on domain history, competition, and implementation pace.',
  },
  {
    question: 'What is included in CRIVORRA’s SEO services?',
    answer:
      'Our SEO engagements cover technical auditing and remediation, keyword and search-intent mapping, on-page content and metadata optimization, internal linking, local SEO and Google Business Profile optimization, white-hat link building, and ongoing Search Console performance tracking.',
  },
  {
    question: 'Can you work with our existing website tech stack or development team?',
    answer:
      'Yes. We work across React, Vite, Next.js, WordPress, Shopify, and custom web applications—either implementing technical and on-page changes directly or delivering clear developer-ready specifications for your internal engineering team.',
  },
  {
    question: 'How do you approach link building without risking search penalties?',
    answer:
      'We avoid paid link farms, private blog networks, and automated outreach blasts. Instead, we focus on competitor gap analysis, relevant editorial outreach, digital PR, directory accuracy, and unlinked brand mention reclamation.',
  },
  {
    question: 'Do we need Local SEO if we operate online or across multiple regions?',
    answer:
      'If you serve customers in specific cities, have physical offices, or rely on regional enquiries, Local SEO and Google Business Profile optimization are essential. For purely national or global businesses, we prioritize broader commercial, technical, and authority-driven SEO.',
  },
  {
    question: 'How is SEO progress measured and reported?',
    answer:
      'We evaluate progress using verified Google Search Console metrics (impressions, clicks, indexed pages, query visibility), Google Analytics conversion events, local profile actions, and technical health checks rather than vanity metrics.',
  },
];

const SectionBadge: React.FC<{ icon: React.ElementType; label: string; dark?: boolean }> = ({
  icon: Icon,
  label,
  dark = false,
}) => (
  <div
    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono-code text-xs font-bold uppercase tracking-wider ${
      dark
        ? 'bg-white/10 border border-white/15 text-[#00D2FF]'
        : 'bg-blue-50 border border-blue-100 text-[#0066FF]'
    }`}
  >
    <Icon className="w-3.5 h-3.5" />
    <span>{label}</span>
  </div>
);

export const SEOServicesPage: React.FC<SEOServicesPageProps> = ({
  onOpenProjectPlanner,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-[#FCFCFD] text-[#0A0F1D]">
      <SeoHead {...SEO_SERVICES_SEO} />

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-subtle border-b border-slate-200/80">
        <div className="absolute top-12 -left-28 w-96 h-96 rounded-full bg-gradient-to-br from-[#0066FF]/12 via-[#00D2FF]/6 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-20 -right-24 w-[420px] h-[420px] rounded-full bg-gradient-to-bl from-[#7928CA]/10 via-[#FF0080]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-10">
          {/* Top Breadcrumb / Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#0066FF] hover:border-blue-200 hover:bg-blue-50/50 transition-all font-semibold text-sm shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono-code text-slate-500">
              <Link to="/" className="hover:text-[#0066FF] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/#services" className="hover:text-[#0066FF] transition-colors">
                Services
              </Link>
              <span>/</span>
              <span className="text-[#0066FF] font-bold">SEO Services</span>
            </nav>
          </div>

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <SectionBadge icon={Search} label="Search Engine Optimization Services" />

            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-slate-900">
              Technical, Local &amp; Growth{' '}
              <span className="crivorra-gradient-vibrant">SEO Services</span> Built to Convert
            </h1>

            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
              CRIVORRA helps growth-focused businesses earn durable visibility in organic search through clean
              technical SEO, intent-driven on-page optimization, local Google Business Profile visibility, and
              strategic link building.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenProjectPlanner}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#0066FF] via-[#7928CA] to-[#FF0080] text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Request an SEO Growth Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#seo-included"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-white border border-slate-200 hover:border-[#0066FF]/40 text-slate-800 hover:text-[#0066FF] font-bold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2 shadow-xs"
              >
                <span>Explore What’s Included</span>
              </a>
            </div>
          </motion.div>

          {/* Hero Quick Anchor Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-4xl mx-auto">
            {[
              { label: 'Technical SEO', href: '#technical-seo' },
              { label: 'On-Page SEO', href: '#on-page-seo' },
              { label: 'Off-Page & Links', href: '#off-page-seo' },
              { label: 'Local & GBP', href: '#local-seo' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-3 rounded-2xl bg-white/90 border border-slate-200/90 hover:border-[#0066FF]/40 text-center text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0066FF] transition-all shadow-2xs"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHAT SEO SERVICES INCLUDE */}
      <section id="seo-included" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <SectionBadge icon={Layers} label="Complete Organic Search Scope" />
            <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              What Our SEO Services Include
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sustainable rankings require more than isolated keyword edits. Every CRIVORRA SEO engagement aligns four
              interconnected pillars—technical infrastructure, on-page relevance, off-page authority, and local search
              signals—into one cohesive acquisition system.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SEO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <a
                  key={pillar.number}
                  href={pillar.href}
                  className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between space-y-5 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${pillar.accent} text-white flex items-center justify-center shadow-sm`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono-code text-xs font-bold text-slate-400">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-xl text-slate-900 group-hover:text-[#0066FF] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF] pt-2">
                    <span>Inspect deliverables</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL SEO */}
      <section
        id="technical-seo"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#070B19] text-white bg-grid-dark relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0066FF]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7928CA]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={Gauge} label="01 • Technical SEO" dark />
              <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight text-white">
                Technical Foundations That Help Search Engines Crawl, Render &amp; Rank Your Site
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Even great content stalls if search engines hit crawl errors, slow rendering, or conflicting
                canonicals. We audit and harden your site architecture so every priority page is efficiently discovered
                and indexed.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECHNICAL_SEO_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl bg-white/5 border border-white/10 p-6 space-y-3 hover:border-[#00D2FF]/40 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00D2FF] shrink-0" />
                  <h3 className="font-display font-bold text-lg text-white">{item.title}</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ON-PAGE SEO */}
      <section id="on-page-seo" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={FileText} label="02 • On-Page SEO" />
              <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
                On-Page Optimization Aligned With Buyer Intent
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We structure every service page and informational hub around what your buyers actually search for—balancing
                clear topical signals for search engines with persuasive clarity for human visitors.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ON_PAGE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="glass-card glass-card-hover rounded-3xl p-6 space-y-3"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 text-[#0066FF] flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OFF-PAGE SEO & LINK BUILDING */}
      <section id="off-page-seo" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <SectionBadge icon={Link2} label="03 • Off-Page SEO & Authority" />
            <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
              Strategic Link Building Without Shortcuts or Spam
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Authoritative backlinks and credible brand mentions remain critical ranking differentiators in competitive
              markets. We earn high-relevance links safely through research-backed outreach rather than risky link
              schemes.
            </p>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2 shadow-2xs">
              <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                Quality Standard
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every placement is vetted for editorial relevance, organic readership, and clean domain history—never
                private blog networks or automated link exchanges.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {OFF_PAGE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="glass-card rounded-3xl p-6 flex items-start gap-4 hover:border-[#7928CA]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#FF0080] text-white font-mono-code text-xs font-bold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-lg text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LOCAL SEO & GOOGLE BUSINESS PROFILE OPTIMIZATION */}
      <section id="local-seo" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <SectionBadge icon={MapPin} label="04 • Local SEO & Google Business Profile" />
            <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              Capture High-Intent Local Searches &amp; Map Pack Visibility
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              When nearby customers search for solutions, your Google Business Profile and local landing pages determine
              who earns the call, direction request, or website visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LOCAL_SEO_ITEMS.map((item) => (
              <div
                key={item.title}
                className="glass-card glass-card-hover rounded-3xl p-6 space-y-3"
              >
                <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 text-[#FF5E1E] flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}

            <div className="rounded-3xl bg-gradient-to-br from-[#0A0F1D] to-slate-900 text-white p-6 flex flex-col justify-between space-y-5 shadow-lg">
              <div className="space-y-2">
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#00D2FF]">
                  Local Audit Ready
                </span>
                <h3 className="font-display font-bold text-xl">
                  Need stronger Google Maps &amp; local visibility?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share your website and target service areas to get a focused SEO &amp; GBP action plan.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenProjectPlanner}
                className="w-full py-3 px-5 rounded-full bg-white text-[#0A0F1D] hover:bg-[#0066FF] hover:text-white font-bold text-sm transition-all cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>Request Local SEO Review</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SEO PROCESS / WORKFLOW */}
      <section id="seo-process" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-slate-50/80 to-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <SectionBadge icon={Compass} label="SEO Execution Workflow" />
            <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              A Structured 5-Stage SEO Process
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every engagement follows a transparent sequence—from technical diagnosis and keyword architecture to
              implementation, authority growth, and Search Console verification.
            </p>
          </div>

          <div className="space-y-4">
            {SEO_WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:border-[#0066FF]/35 transition-colors"
              >
                <div className="lg:col-span-3 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0066FF] to-[#7928CA] text-white font-mono-code font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                    {item.step}
                  </div>
                  <div>
                    <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#0066FF]">
                      {item.phase}
                    </div>
                    <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <p className="lg:col-span-5 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>

                <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                  {item.outputs.map((output) => (
                    <span
                      key={output}
                      className="px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-semibold text-slate-700"
                    >
                      {output}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE CRIVORRA */}
      <section id="why-crivorra" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <SectionBadge icon={ShieldCheck} label="Why Partner With CRIVORRA" />
            <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              Built by Strategists &amp; Web Engineers Together
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We don’t treat SEO as a detached checklist of spreadsheets. We align search strategy with real site
              architecture, brand credibility, and conversion tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_CRIVORRA_POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="glass-card glass-card-hover rounded-3xl p-7 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 text-[#0066FF] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-xl text-slate-900">
                      {point.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section id="seo-faq" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <SectionBadge icon={Globe} label="Frequently Asked Questions" />
            <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
              Common Questions About SEO Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Clear answers on deliverables, timelines, technical compatibility, and reporting.
            </p>
          </div>

          <div className="space-y-3">
            {SEO_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`seo-faq-panel-${index}`}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/80 transition-colors"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0066FF]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`seo-faq-panel-${index}`}
                      className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CONTACT CTA */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#070B19] text-white relative overflow-hidden text-center bg-grid-dark">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-[#0066FF]/20 via-[#7928CA]/20 to-[#FF0080]/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-7">
          <SectionBadge icon={Sparkles} label="Start Your SEO Engagement" dark />

          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06]">
            Ready to Build Lasting{' '}
            <span className="crivorra-gradient-vibrant">Organic Visibility?</span>
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            Tell us about your website, target markets, and growth priorities. We’ll review your current search
            presence and outline a focused SEO roadmap.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenProjectPlanner}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#0066FF] to-[#7928CA] text-white font-display font-bold text-sm sm:text-base hover:shadow-2xl hover:shadow-blue-500/35 hover:scale-[1.03] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5 border border-white/15"
            >
              <span>Start SEO Project Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              to="/#contact"
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Visit Contact Section</span>
            </Link>

            <a
              href="mailto:contact@crivorra.com"
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4 text-[#00D2FF]" />
              <span>contact@crivorra.com</span>
            </a>

            <a
              href="tel:+919893509493"
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#00D2FF]" />
              <span>+91 9893509493</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
