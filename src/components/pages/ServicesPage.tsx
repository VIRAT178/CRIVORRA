import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Code2,
  Compass,
  Globe,
  Layers,
  Mail,
  Megaphone,
  Phone,
  Search,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { SeoHead } from '../common/SeoHead';
import { SERVICES_SEO } from '../../seo/routes';

interface ServicesPageProps {
  onOpenProjectPlanner: () => void;
}

interface ServicePillar {
  number: string;
  title: string;
  summary: string;
  href: string;
  icon: React.ElementType;
  accent: string;
}

interface CapabilityCard {
  title: string;
  description: string;
}

interface ProcessStep {
  step: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

const SERVICE_OVERVIEW_CARDS: ServicePillar[] = [
  {
    number: '01',
    title: 'Digital Marketing Strategy',
    summary: 'Growth planning, audience research, competitor benchmarking, and conversion optimization.',
    href: '#digital-marketing-strategy',
    icon: Target,
    accent: 'from-[#0066FF] to-[#00D2FF]',
  },
  {
    number: '02',
    title: 'Search Engine Optimization',
    summary: 'Technical SEO, on-page structure, local visibility, content strategy, and link building.',
    href: '#seo-services',
    icon: Search,
    accent: 'from-[#7928CA] to-[#0066FF]',
  },
  {
    number: '03',
    title: 'Google Ads & PPC',
    summary: 'High-intent Search campaigns, Display advertising, optimization, and conversion tracking.',
    href: '#google-ads',
    icon: TrendingUp,
    accent: 'from-[#0066FF] to-[#7928CA]',
  },
  {
    number: '04',
    title: 'Meta Ads',
    summary: 'Facebook and Instagram campaigns, audience segmentation, retargeting, and testing.',
    href: '#meta-ads',
    icon: Megaphone,
    accent: 'from-[#FF0080] to-[#7928CA]',
  },
  {
    number: '05',
    title: 'Social Media Marketing',
    summary: 'Channel strategy, content planning, consistent brand communication, and engagement.',
    href: '#social-media-marketing',
    icon: Share2,
    accent: 'from-[#FF5E1E] to-[#FF0080]',
  },
  {
    number: '06',
    title: 'Website Development',
    summary: 'Responsive business websites, focused landing pages, and clean SEO-ready performance.',
    href: '#website-development',
    icon: Code2,
    accent: 'from-[#00D2FF] to-[#0066FF]',
  },
  {
    number: '07',
    title: 'AI Automation',
    summary: 'Practical workflow automation, AI-assisted operations, and lead routing systems.',
    href: '#ai-automation',
    icon: Bot,
    accent: 'from-[#7928CA] to-[#FF0080]',
  },
  {
    number: '08',
    title: 'GEO & AEO',
    summary: 'Generative Engine Optimization and Answer Engine Optimization for AI-assisted discovery.',
    href: '#geo-aeo',
    icon: Globe,
    accent: 'from-[#0066FF] to-[#00D2FF]',
  },
];

const STRATEGY_ITEMS: CapabilityCard[] = [
  {
    title: 'Business Growth Planning',
    description:
      'Align marketing channels, acquisition budgets, and service priorities directly with your commercial goals and customer buying stages.',
  },
  {
    title: 'Integrated Marketing Strategy',
    description:
      'Connect organic search, paid advertising, social communication, and landing page experiences so each channel reinforces the others.',
  },
  {
    title: 'Audience & Competitor Research',
    description:
      'Map real buyer questions, search demand, positioning gaps, and competitor messaging before allocating media spend or content effort.',
  },
  {
    title: 'Conversion Rate Optimization',
    description:
      'Refine page hierarchy, offer clarity, enquiry flows, and calls to action so existing traffic converts more consistently into qualified leads.',
  },
];

const SEO_CAPABILITIES: CapabilityCard[] = [
  {
    title: 'Technical SEO',
    description:
      'Improve crawlability, indexation hygiene, canonical tags, XML sitemaps, mobile rendering, and Core Web Vitals performance.',
  },
  {
    title: 'On-Page SEO',
    description:
      'Structure service pages around buyer search intent with clean heading hierarchy, descriptive metadata, and strategic internal links.',
  },
  {
    title: 'Local SEO',
    description:
      'Strengthen Google Business Profile signals, local landing pages, and regional relevance for service-area and location-based searches.',
  },
  {
    title: 'SEO Content Strategy',
    description:
      'Plan helpful topic clusters and commercial service pages that answer customer questions without keyword stuffing or duplicate overlap.',
  },
  {
    title: 'Link Building',
    description:
      'Build domain credibility through competitor backlink gap analysis, relevant editorial outreach, digital PR, and brand mention reclamation.',
  },
];

const GOOGLE_ADS_ITEMS: CapabilityCard[] = [
  {
    title: 'Search Campaigns',
    description:
      'Capture high-intent buyers actively searching for your services using tightly themed ad groups, clear ad copy, and negative keyword control.',
  },
  {
    title: 'Display Advertising',
    description:
      'Extend brand reach and retarget prior site visitors across relevant placements with clean creative and controlled frequency.',
  },
  {
    title: 'Campaign Optimization',
    description:
      'Continuously refine search term reports, bidding strategies, ad extensions, and landing page alignment to reduce wasted spend.',
  },
  {
    title: 'Conversion Tracking',
    description:
      'Configure reliable form, call, and key-action tracking via Google Tag Manager and GA4 so bidding decisions rely on real lead signals.',
  },
];

const META_ADS_ITEMS: CapabilityCard[] = [
  {
    title: 'Facebook & Instagram Advertising',
    description:
      'Run structured feed, story, and reel campaigns tailored to how prospective customers discover services on Meta platforms.',
  },
  {
    title: 'Audience Targeting',
    description:
      'Combine location, interest, behavioral, and first-party audience signals to reach relevant decision-makers without broad waste.',
  },
  {
    title: 'Retargeting Sequences',
    description:
      'Re-engage website visitors, video viewers, and social engagers with follow-up messaging that addresses objections and prompts enquiries.',
  },
  {
    title: 'Creative & Funnel Optimization',
    description:
      'Test ad hooks, visual formats, and landing or lead-form destinations systematically to improve lead quality over time.',
  },
];

const SOCIAL_MEDIA_ITEMS: CapabilityCard[] = [
  {
    title: 'Social Media Strategy',
    description:
      'Define channel roles, positioning themes, and realistic publishing cadences aligned with where your audience actually pays attention.',
  },
  {
    title: 'Content Planning',
    description:
      'Build structured editorial calendars spanning educational posts, service spotlights, short-form video concepts, and proof-led updates.',
  },
  {
    title: 'Brand Communication',
    description:
      'Maintain a consistent visual identity and clear voice across profiles so prospects recognize and trust your business immediately.',
  },
  {
    title: 'Audience Engagement',
    description:
      'Encourage meaningful interactions through clear prompts, timely comment and message workflows, and community-focused storytelling.',
  },
];

const WEB_DEV_ITEMS: CapabilityCard[] = [
  {
    title: 'Business Websites',
    description:
      'Design and build clear, trustworthy company websites that communicate your positioning, services, and differentiation cleanly.',
  },
  {
    title: 'Responsive Web Development',
    description:
      'Engineer layouts that adapt smoothly across mobile phones, tablets, laptops, and large monitors without broken spacing or overflow.',
  },
  {
    title: 'Focused Landing Pages',
    description:
      'Build campaign-specific landing pages structured for paid search, Meta ads, and organic traffic with fast paths to enquiry.',
  },
  {
    title: 'Performance & SEO Foundations',
    description:
      'Implement semantic HTML, clean URL structures, fast asset loading, and indexable metadata directly in the codebase from day one.',
  },
];

const AI_AUTOMATION_ITEMS: CapabilityCard[] = [
  {
    title: 'Business Workflow Automation',
    description:
      'Connect forms, spreadsheets, CRMs, and notification tools to reduce repetitive manual data entry and handoff delays between teams.',
  },
  {
    title: 'AI-Assisted Processes',
    description:
      'Integrate practical AI drafting, categorization, and summarization helpers into internal workflows with human review where accuracy matters.',
  },
  {
    title: 'Lead Management Automation',
    description:
      'Route incoming enquiries automatically, trigger prompt acknowledgement workflows, and organize lead context so follow-ups stay consistent.',
  },
];

const GEO_AEO_ITEMS: CapabilityCard[] = [
  {
    title: 'Generative Engine Optimization (GEO)',
    description:
      'Structure brand, service, and expertise information clearly across your site so AI-assisted search platforms accurately understand and cite what you offer.',
  },
  {
    title: 'Answer Engine Optimization (AEO)',
    description:
      'Format core customer questions and concise, direct explanations with clean headings and semantic markup for answer-focused search experiences.',
  },
  {
    title: 'Cross-Platform Discovery Alignment',
    description:
      'Keep entity naming, service descriptions, and factual details consistent across your website, Search Console assets, and business profiles.',
  },
];

const WORKING_PROCESS: ProcessStep[] = [
  {
    step: '01',
    phase: 'Discovery',
    title: 'Research',
    description:
      'Audit your current website, analytics, search visibility, ad accounts, and competitor positioning to understand where real opportunities sit.',
    deliverables: ['Site & Channel Audit', 'Audience Research', 'Competitor Review'],
  },
  {
    step: '02',
    phase: 'Blueprint',
    title: 'Strategy',
    description:
      'Prioritize channels, keyword themes, campaign structures, landing page updates, and tracking requirements into a realistic execution plan.',
    deliverables: ['Channel Roadmap', 'Tracking Plan', 'Messaging Architecture'],
  },
  {
    step: '03',
    phase: 'Execution',
    title: 'Implementation',
    description:
      'Launch technical fixes, on-page improvements, Google and Meta campaigns, website updates, and workflow automations cleanly.',
    deliverables: ['Technical & Page Updates', 'Campaign Launch', 'Automation Setup'],
  },
  {
    step: '04',
    phase: 'Refinement',
    title: 'Optimization',
    description:
      'Review search query data, ad performance, creative engagement, and conversion friction to steadily improve efficiency and lead quality.',
    deliverables: ['Bid & Audience Tuning', 'Landing Page Refinement', 'Content Updates'],
  },
  {
    step: '05',
    phase: 'Visibility',
    title: 'Reporting',
    description:
      'Share clear summaries of work completed, verified analytics and Search Console trends, and the next priorities for growth.',
    deliverables: ['Analytics & GSC Summary', 'Lead Attribution View', 'Next-Step Priorities'],
  },
];

const SERVICES_FAQS: FAQItem[] = [
  {
    question: 'Which digital marketing services should a business start with?',
    answer:
      'The right starting point depends on your sales cycle and current website readiness. Businesses needing immediate enquiries often pair focused landing pages and Google Ads or Meta Ads with conversion tracking, while building long-term organic visibility through SEO, content, and GEO/AEO.',
  },
  {
    question: 'Can CRIVORRA manage website development alongside SEO and paid ads?',
    answer:
      'Yes. Because we handle web engineering alongside search and paid acquisition, technical SEO foundations, responsive layouts, page speed, and conversion tracking are built directly into your pages rather than bolted on afterward.',
  },
  {
    question: 'How do SEO, GEO, and AEO work together?',
    answer:
      'Traditional SEO ensures search engines can crawl, index, and rank your pages for commercial queries. GEO and AEO build on that foundation by organizing direct answers, clear entity details, and structured topics so AI-assisted search tools and answer engines interpret your business accurately.',
  },
  {
    question: 'Do we keep ownership of our ad accounts, website, and analytics?',
    answer:
      'Yes. Your Google Ads, Meta Business Manager, Google Analytics, Google Search Console, domain, and website codebase remain under your ownership, with transparent access throughout the engagement.',
  },
  {
    question: 'What kind of AI automation does CRIVORRA implement?',
    answer:
      'We focus on practical operational workflows—such as routing website enquiries into your CRM or inbox, automating follow-up notifications, and adding AI-assisted drafting or lead categorization where it saves manual effort without sacrificing human oversight.',
  },
  {
    question: 'How do we start a project or request a custom scope?',
    answer:
      'Use the project enquiry button on this page or email contact@crivorra.com with your website URL and priorities. We will review your current setup and recommend a practical scope tailored to your business goals.',
  },
];

const SectionBadge: React.FC<{
  icon: React.ElementType;
  label: string;
  dark?: boolean;
}> = ({ icon: Icon, label, dark = false }) => (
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

const CapabilityGrid: React.FC<{
  items: CapabilityCard[];
  columns?: '2' | '3';
  dark?: boolean;
}> = ({ items, columns = '2', dark = false }) => (
  <div
    className={`grid grid-cols-1 md:grid-cols-2 ${
      columns === '3' ? 'lg:grid-cols-3' : ''
    } gap-5`}
  >
    {items.map((item) => (
      <div
        key={item.title}
        className={
          dark
            ? 'rounded-3xl bg-white/5 border border-white/10 p-6 space-y-2.5 hover:border-[#00D2FF]/40 transition-colors'
            : 'glass-card glass-card-hover rounded-3xl p-6 space-y-2.5'
        }
      >
        <div className="flex items-start gap-2.5">
          <CheckCircle2
            className={`w-4 h-4 mt-1 shrink-0 ${
              dark ? 'text-[#00D2FF]' : 'text-[#0066FF]'
            }`}
          />
          <h3
            className={`font-display font-bold text-lg ${
              dark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {item.title}
          </h3>
        </div>
        <p
          className={`text-sm leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {item.description}
        </p>
      </div>
    ))}
  </div>
);

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenProjectPlanner,
}) => {
  return (
    <div className="min-h-screen bg-[#FCFCFD] text-[#0A0F1D]">
      <SeoHead {...SERVICES_SEO} />

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-subtle border-b border-slate-200/80">
        <div className="absolute top-12 -left-28 w-96 h-96 rounded-full bg-gradient-to-br from-[#0066FF]/12 via-[#00D2FF]/6 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-20 -right-24 w-[420px] h-[420px] rounded-full bg-gradient-to-bl from-[#7928CA]/10 via-[#FF0080]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-10">
          {/* Top Breadcrumb Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#0066FF] hover:border-blue-200 hover:bg-blue-50/50 transition-all font-semibold text-sm shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono-code text-slate-500"
            >
              <Link to="/" className="hover:text-[#0066FF] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#0066FF] font-bold">Services</span>
            </nav>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <SectionBadge
              icon={Layers}
              label="Full-Stack Digital Growth Services"
            />

            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-slate-900">
              Digital Marketing, Web Development &amp;{' '}
              <span className="crivorra-gradient-vibrant">AI Automation</span>{' '}
              Services
            </h1>

            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              CRIVORRA helps businesses build connected acquisition systems—combining digital marketing strategy, SEO, Google Ads, Meta Ads, social media, responsive web development, practical AI automation, and GEO/AEO visibility.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenProjectPlanner}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#0066FF] via-[#7928CA] to-[#FF0080] text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Request a Services Scope</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#all-services-overview"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-white border border-slate-200 hover:border-[#0066FF]/40 text-slate-800 hover:text-[#0066FF] font-bold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2 shadow-xs"
              >
                <span>Explore All Services</span>
              </a>
            </div>
          </motion.div>

          {/* Overview Grid */}
          <div id="all-services-overview" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            {SERVICE_OVERVIEW_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.number}
                  href={card.href}
                  className="glass-card glass-card-hover rounded-3xl p-5 flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${card.accent} text-white flex items-center justify-center shadow-sm`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono-code text-xs font-bold text-slate-400">
                        {card.number}
                      </span>
                    </div>
                    <h2 className="font-display font-extrabold text-lg text-slate-900 group-hover:text-[#0066FF] transition-colors">
                      {card.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {card.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF]">
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. DIGITAL MARKETING STRATEGY */}
      <section
        id="digital-marketing-strategy"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={Target} label="01 • Digital Marketing Strategy" />
              <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
                Growth Strategy Built Around Buyer Intent &amp; Conversion
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Before launching campaigns or creating content, we align positioning, audience research, channel selection, and conversion paths so every activity serves measurable business priorities.
              </p>
            </div>
          </div>

          <CapabilityGrid items={STRATEGY_ITEMS} columns="2" />
        </div>
      </section>

      {/* 3. SEARCH ENGINE OPTIMIZATION */}
      <section
        id="seo-services"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#070B19] text-white bg-grid-dark relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0066FF]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7928CA]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={Search} label="02 • Search Engine Optimization" dark />
              <h2 className="font-display font-black text-2xl sm:text-4xl text-white tracking-tight">
                Technical, On-Page, Local &amp; Authority-Driven SEO
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                We strengthen your organic search presence by pairing clean technical foundations with intent-aligned content, local visibility, and ethical link acquisition.
              </p>
              <Link
                to="/services/seo/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0A0F1D] hover:bg-[#00D2FF] font-display font-bold text-xs sm:text-sm transition-colors"
              >
                <span>Explore Dedicated SEO Services Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <CapabilityGrid items={SEO_CAPABILITIES} columns="3" dark />
        </div>
      </section>

      {/* 4. GOOGLE ADS AND PPC */}
      <section
        id="google-ads"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={TrendingUp} label="03 • Google Ads & PPC" />
              <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
                High-Intent Search &amp; Display Advertising With Clear Attribution
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Reach prospective customers when they are actively looking for solutions—backed by clean keyword segmentation, landing page alignment, and accurate conversion tracking.
              </p>
            </div>
          </div>

          <CapabilityGrid items={GOOGLE_ADS_ITEMS} columns="2" />
        </div>
      </section>

      {/* 5. META ADS */}
      <section
        id="meta-ads"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={Megaphone} label="04 • Meta Ads" />
              <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
                Facebook &amp; Instagram Campaigns Engineered for Qualified Demand
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Build awareness and convert interest into enquiries using structured Meta campaigns, refined audience targeting, retargeting sequences, and iterative creative testing.
              </p>
            </div>
          </div>

          <CapabilityGrid items={META_ADS_ITEMS} columns="2" />
        </div>
      </section>

      {/* 6. SOCIAL MEDIA MARKETING */}
      <section
        id="social-media-marketing"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={Share2} label="05 • Social Media Marketing" />
              <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
                Consistent Brand Communication &amp; Audience Engagement
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Turn social channels into credible brand touchpoints with structured content planning, sharp visual communication, and consistent audience engagement.
              </p>
            </div>
          </div>

          <CapabilityGrid items={SOCIAL_MEDIA_ITEMS} columns="2" />
        </div>
      </section>

      {/* 7. WEBSITE DEVELOPMENT */}
      <section
        id="website-development"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={Code2} label="06 • Website Development" />
              <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
                Fast, Responsive Websites &amp; Landing Pages Built With SEO Foundations
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Marketing campaigns underperform when sent to slow or unclear pages. We build responsive business websites and focused landing pages engineered for clarity, speed, and search crawlability.
              </p>
            </div>
          </div>

          <CapabilityGrid items={WEB_DEV_ITEMS} columns="2" />
        </div>
      </section>

      {/* 8. AI AUTOMATION */}
      <section
        id="ai-automation"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={Bot} label="07 • AI Automation" />
              <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
                Practical Workflow &amp; Lead Management Automation
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We apply automation where it removes real operational friction—connecting enquiry forms, lead routing, and AI-assisted team processes cleanly without overpromising or replacing essential human judgment.
              </p>
            </div>
          </div>

          <CapabilityGrid items={AI_AUTOMATION_ITEMS} columns="3" />
        </div>
      </section>

      {/* 9. GEO AND AEO */}
      <section
        id="geo-aeo"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 bg-[#070B19] text-white bg-grid-dark relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#0066FF]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <SectionBadge icon={Globe} label="08 • GEO & AEO" dark />
              <h2 className="font-display font-black text-2xl sm:text-4xl text-white tracking-tight">
                Generative Engine &amp; Answer Engine Optimization
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Buyers increasingly discover agencies and service providers through AI summaries and direct answer experiences alongside traditional search results. We structure clear, verifiable content across your site so both search engines and AI-assisted discovery systems represent your business accurately.
              </p>
            </div>
          </div>

          <CapabilityGrid items={GEO_AEO_ITEMS} columns="3" dark />
        </div>
      </section>

      {/* 10. OUR WORKING PROCESS */}
      <section
        id="working-process"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-slate-50/80 to-white border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <SectionBadge icon={Compass} label="Our Working Process" />
            <h2 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight">
              Five Disciplined Stages From Research to Reporting
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every engagement follows a clear, repeatable workflow so priorities, deliverables, and outcomes stay transparent.
            </p>
          </div>

          <div className="space-y-4">
            {WORKING_PROCESS.map((item) => (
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
                  {item.deliverables.map((deliverable) => (
                    <span
                      key={deliverable}
                      className="px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-semibold text-slate-700"
                    >
                      {deliverable}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS (Detailed visible answers) */}
      <section
        id="services-faq"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70"
      >
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <SectionBadge icon={BarChart3} label="Frequently Asked Questions" />
            <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
              Common Questions About Our Digital Marketing Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Clear answers on service scope, channel selection, account ownership, and how we get started.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SERVICES_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 space-y-3 shadow-2xs"
              >
                <div className="flex items-start gap-3">
                  <Workflow className="w-5 h-5 text-[#0066FF] mt-0.5 shrink-0" />
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 leading-snug">
                    {faq.question}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pl-8">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FINAL PROJECT ENQUIRY CTA */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#070B19] text-white relative overflow-hidden text-center bg-grid-dark">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-[#0066FF]/20 via-[#7928CA]/20 to-[#FF0080]/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-7">
          <SectionBadge icon={Sparkles} label="Start Your Project" dark />

          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06]">
            Ready to Align Your{' '}
            <span className="crivorra-gradient-vibrant">Marketing, Web &amp; AI</span>{' '}
            Systems?
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            Share your website, service priorities, and current challenges. We will review your setup and outline a focused roadmap for growth.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenProjectPlanner}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#0066FF] to-[#7928CA] text-white font-display font-bold text-sm sm:text-base hover:shadow-2xl hover:shadow-blue-500/35 hover:scale-[1.03] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5 border border-white/15"
            >
              <span>Start Project Enquiry</span>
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
