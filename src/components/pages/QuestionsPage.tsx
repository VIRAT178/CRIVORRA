import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  Compass,
  HelpCircle,
  Mail,
  Megaphone,
  Phone,
  Search,
  Share2,
  Sparkles,
} from 'lucide-react';
import { SeoHead } from '../common/SeoHead';
import { QUESTIONS_SEO } from '../../seo/routes';

interface QuestionsPageProps {
  onOpenProjectPlanner: () => void;
}

interface QuestionItem {
  question: string;
  answer: string;
  linkTo?: string;
  linkLabel?: string;
}

interface QuestionSection {
  id: string;
  code: string;
  badge: string;
  title: string;
  intro: string;
  icon: React.ElementType;
  dark?: boolean;
  items: QuestionItem[];
}

const QUESTION_SECTIONS: QuestionSection[] = [
  {
    id: 'digital-marketing-agency',
    code: 'Section A',
    badge: 'Digital Marketing Agency',
    title: 'Understanding Digital Marketing Agencies',
    intro:
      'How specialized marketing partners plan campaigns, allocate effort, and work alongside business owners.',
    icon: Briefcase,
    items: [
      {
        question: 'What does a digital marketing agency do?',
        answer:
          'A digital marketing agency plans, builds, and manages online channels that connect a business with potential customers. Day-to-day responsibilities typically span audience and competitor research, search engine optimization, paid search and social campaigns, website or landing page improvements, analytics setup, and ongoing performance refinement.',
      },
      {
        question: 'How can a digital marketing agency help a business?',
        answer:
          'An agency brings cross-channel execution and measurement discipline so businesses do not have to coordinate separate freelancers for SEO, ad buying, copywriting, and web engineering. By aligning messaging, technical site health, and conversion tracking under one plan, marketing spend and content effort become easier to evaluate.',
      },
      {
        question: 'What services should a business expect?',
        answer:
          'Depending on business stage and goals, a full-service partner usually covers marketing strategy, technical and on-page SEO, Google Ads and Meta Ads management, social media planning, responsive website or landing page development, conversion tracking, and practical workflow automation.',
        linkTo: '/services/',
        linkLabel: 'View CRIVORRA service scope',
      },
      {
        question: 'How should a business choose an agency?',
        answer:
          'Look for transparent communication, clear explanations of deliverables, and full client ownership of ad accounts, analytics, and website assets. Avoid partners that promise guaranteed rankings or instant results without first reviewing your market competition, website condition, and sales cycle.',
      },
    ],
  },
  {
    id: 'seo',
    code: 'Section B',
    badge: 'Search Engine Optimization',
    title: 'SEO & Organic Search Visibility',
    intro:
      'Practical answers on how organic rankings work, what technical and local optimization involve, and realistic timelines.',
    icon: Search,
    dark: true,
    items: [
      {
        question: 'What is SEO?',
        answer:
          'Search Engine Optimization (SEO) is the process of improving a website’s technical structure, page content, and external authority so search engines can crawl, understand, and rank its pages when people search for relevant products, services, or answers.',
      },
      {
        question: 'How long does SEO take?',
        answer:
          'SEO builds momentum progressively rather than overnight. Fixing technical crawl blockers and clarifying page metadata can influence how Google indexes a site within weeks, while earning competitive commercial rankings typically takes several months of consistent on-page, content, and authority work—depending on competition and existing domain strength.',
      },
      {
        question: 'What is technical SEO?',
        answer:
          'Technical SEO focuses on the underlying engineering signals that affect how search bots access and render a site. It covers XML sitemaps, robots.txt rules, canonical tags, URL consistency, mobile rendering, page speed metrics such as Core Web Vitals, and structured semantic markup.',
        linkTo: '/services/seo/',
        linkLabel: 'Explore dedicated SEO services',
      },
      {
        question: 'What is local SEO?',
        answer:
          'Local SEO improves a business’s visibility for geographically qualified searches—such as service-plus-city queries or "near me" intent. It combines accurate location signals on your website with consistent business directory information and local profile activity.',
      },
      {
        question: 'What is Google Business Profile optimization?',
        answer:
          'Google Business Profile optimization involves configuring and maintaining your official Google listing with accurate primary and secondary business categories, service areas, hours, descriptions, photos, and review responses so prospective local customers find reliable details in Google Search and Maps.',
      },
      {
        question: 'How do businesses improve organic search visibility?',
        answer:
          'Durable organic visibility comes from addressing four areas together: keeping the site technically clean and fast, creating dedicated pages that directly answer buyer search intent, connecting related pages with clear internal links, and earning credible mentions or links from relevant industry websites.',
      },
    ],
  },
  {
    id: 'paid-advertising',
    code: 'Section C',
    badge: 'Paid Advertising',
    title: 'Google Ads, Meta Ads & PPC Measurement',
    intro:
      'How paid acquisition channels work, how costs are controlled, and what metrics show whether campaigns are working.',
    icon: Megaphone,
    items: [
      {
        question: 'What are Google Ads?',
        answer:
          'Google Ads is Google’s advertising platform for reaching people across Google Search, Display placements, YouTube, and partner properties. Search ads appear directly when users enter relevant queries, making them effective for capturing active commercial intent.',
      },
      {
        question: 'What are Meta Ads?',
        answer:
          'Meta Ads refers to paid campaigns managed through Meta Ads Manager across Facebook, Instagram, Messenger, and the Audience Network. Unlike search ads that respond to typed queries, Meta Ads introduce your offer to targeted audiences in feeds, stories, and reels and re-engage past visitors through retargeting.',
      },
      {
        question: 'What is PPC advertising?',
        answer:
          'Pay-Per-Click (PPC) is an advertising model where advertisers typically pay when a user clicks an ad rather than simply for an impression. Costs per click depend on keyword or audience competition, ad relevance, bidding strategy, and landing page experience, so structured targeting and negative keywords matter.',
      },
      {
        question: 'What is conversion tracking?',
        answer:
          'Conversion tracking records meaningful visitor actions after someone clicks an ad or visits your site—such as submitting an enquiry form, clicking a phone or WhatsApp link, or booking a consultation. Accurate tracking separates real business enquiries from raw clicks.',
      },
      {
        question: 'How should businesses evaluate advertising performance?',
        answer:
          'Instead of judging campaigns only by impressions or click volume, evaluate cost per qualified enquiry, conversion rate on the landing page, lead quality reported by your sales team, and return relative to customer lifetime value.',
      },
    ],
  },
  {
    id: 'social-media-marketing',
    code: 'Section D',
    badge: 'Social Media Marketing',
    title: 'Social Channels, Strategy & Publishing Cadence',
    intro:
      'Choosing the right social platforms and maintaining consistent communication without spreading resources too thin.',
    icon: Share2,
    items: [
      {
        question: 'What is social media marketing?',
        answer:
          'Social media marketing uses organic content, short-form video, community interaction, and paid amplification on social platforms to build brand familiarity, demonstrate expertise, and direct interested audiences toward your website or enquiry channels.',
      },
      {
        question: 'Which platforms should businesses use?',
        answer:
          'Select platforms based on where your buyers research and interact rather than trying to post everywhere equally. B2B companies often prioritize LinkedIn alongside YouTube or Instagram for brand proof, while consumer and local brands frequently focus on Instagram, Facebook, and YouTube Shorts.',
      },
      {
        question: 'How often should businesses publish content?',
        answer:
          'Consistency matters more than arbitrary daily volume. A sustainable schedule—such as two to four well-prepared posts per week aligned with real customer questions, service insights, and visual demonstrations—generally outperforms bursts of rushed content followed by long gaps.',
      },
    ],
  },
  {
    id: 'website-development',
    code: 'Section E',
    badge: 'Website Development',
    title: 'Websites, Landing Pages & SEO Architecture',
    intro:
      'Why web engineering directly shapes both search visibility and how effectively paid or organic traffic converts.',
    icon: Code2,
    items: [
      {
        question: 'Why does a business need a website?',
        answer:
          'Social profiles and third-party directories sit on rented platforms whose algorithms and layouts can change at any time. A dedicated business website gives you a permanent, searchable asset that you own completely—where prospects can verify credibility, explore services in depth, and submit enquiries directly.',
      },
      {
        question: 'What makes a website SEO-friendly?',
        answer:
          'An SEO-friendly website loads quickly on mobile networks, renders clean semantic HTML headings and text without hiding key content, uses descriptive URLs and canonical tags, keeps internal navigation logical, and provides unique titles and meta descriptions for every indexable page.',
      },
      {
        question: 'What is the difference between a landing page and a business website?',
        answer:
          'A business website serves multiple visitor needs—explaining company background, full service lines, FAQs, and contact options through connected navigation. A landing page is a focused single-purpose page tailored to one campaign or offer, minimizing distractions so ad or search visitors take one clear next step.',
      },
    ],
  },
  {
    id: 'ai-geo-aeo',
    code: 'Section F',
    badge: 'AI, GEO & AEO',
    title: 'AI Automation, Generative & Answer Engine Optimization',
    intro:
      'Clear explanations of how AI workflows save operational time and how structured content supports modern AI-assisted discovery.',
    icon: Bot,
    dark: true,
    items: [
      {
        question: 'What is AI automation?',
        answer:
          'AI automation combines rule-based software integrations with AI language or classification capabilities to handle repetitive operational tasks—such as routing website enquiries to the right team member, summarizing incoming lead details, or triggering prompt follow-up workflows with human review where needed.',
      },
      {
        question: 'What is Generative Engine Optimization?',
        answer:
          'Generative Engine Optimization (GEO) is the practice of organizing brand facts, service descriptions, and authoritative explanations clearly across the web so AI-powered discovery tools and generative search summaries can accurately interpret and reference your business.',
      },
      {
        question: 'What is Answer Engine Optimization?',
        answer:
          'Answer Engine Optimization (AEO) structures pages around real customer questions using clear headings and concise, direct explanations so search engines and voice or AI answer interfaces can surface accurate responses.',
      },
      {
        question: 'How can structured content help AI-powered search systems?',
        answer:
          'AI-powered search systems rely on unambiguous context to avoid misinterpreting what a company offers. When headings map cleanly to specific questions, terminology stays consistent, and verifiable JSON-LD schema matches visible page text, automated crawlers and language models can parse your services reliably.',
      },
    ],
  },
  {
    id: 'working-with-crivorra',
    code: 'Section G',
    badge: 'Working With CRIVORRA',
    title: 'Starting & Collaborating on a Project',
    intro:
      'What happens from initial consultation through planning and execution when partnering with CRIVORRA.',
    icon: Compass,
    items: [
      {
        question: 'How does CRIVORRA approach a project?',
        answer:
          'We start with discovery and technical review before recommending channels or ad spend. From there, we align strategy, website foundations, search visibility, paid acquisition, and workflow automation into a prioritized roadmap tailored to your stage of growth.',
        linkTo: '/about/',
        linkLabel: 'Learn more about CRIVORRA',
      },
      {
        question: 'How can a business request a consultation?',
        answer:
          'You can submit your project details through our interactive project planner from any enquiry button on the site, visit the contact section on the homepage, or email contact@crivorra.com directly.',
      },
      {
        question: 'What information is needed to start a project?',
        answer:
          'Sharing your website URL, primary products or services, target geographic markets, current marketing channels, and main business goals gives us enough context to review your setup and prepare practical next-step recommendations.',
      },
    ],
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

export const QuestionsPage: React.FC<QuestionsPageProps> = ({
  onOpenProjectPlanner,
}) => {
  return (
    <div className="min-h-screen bg-[#FCFCFD] text-[#0A0F1D]">
      <SeoHead {...QUESTIONS_SEO} />

      {/* HERO SECTION */}
      <section className="relative pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-subtle border-b border-slate-200/80">
        <div className="absolute top-12 -left-28 w-96 h-96 rounded-full bg-gradient-to-br from-[#0066FF]/12 via-[#00D2FF]/6 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-20 -right-24 w-[420px] h-[420px] rounded-full bg-gradient-to-bl from-[#7928CA]/10 via-[#FF0080]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-10">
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
              <span className="text-[#0066FF] font-bold">Questions</span>
            </nav>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-4xl mx-auto text-center space-y-6"
          >
            <SectionBadge
              icon={HelpCircle}
              label="Knowledge & Strategy Guide"
            />

            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-slate-900">
              Digital Marketing{' '}
              <span className="crivorra-gradient-vibrant">
                Questions &amp; Answers
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Practical answers to help businesses understand digital marketing services, strategy, budgeting factors, SEO, paid advertising, website development, AI automation, and sustainable online growth.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenProjectPlanner}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#0066FF] via-[#7928CA] to-[#FF0080] text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Ask About Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/services/"
                className="w-full sm:w-auto px-7 py-4 rounded-full bg-white border border-slate-200 hover:border-[#0066FF]/40 text-slate-800 hover:text-[#0066FF] font-bold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2 shadow-xs"
              >
                <span>Explore Services Overview</span>
              </Link>
            </div>
          </motion.div>

          {/* Topic Jump Index */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-2">
            {QUESTION_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="px-3 py-3 rounded-2xl bg-white/95 border border-slate-200/90 hover:border-[#0066FF]/40 text-center transition-all shadow-2xs group"
              >
                <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#0066FF]">
                  {section.code}
                </div>
                <div className="text-xs font-bold text-slate-800 group-hover:text-[#0066FF] mt-0.5">
                  {section.badge}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTIONS A THROUGH G */}
      {QUESTION_SECTIONS.map((section, idx) => {
        const Icon = section.icon;
        const isDark = Boolean(section.dark);
        const isAltLight = !isDark && idx % 2 === 0;

        return (
          <section
            key={section.id}
            id={section.id}
            className={`py-16 sm:py-22 px-4 sm:px-6 lg:px-8 relative overflow-hidden ${
              isDark
                ? 'bg-[#070B19] text-white bg-grid-dark'
                : isAltLight
                  ? 'bg-slate-50/70 border-b border-slate-200/80'
                  : 'bg-[#FCFCFD] border-b border-slate-200/80'
            }`}
          >
            {isDark && (
              <>
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#0066FF]/15 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7928CA]/15 rounded-full blur-3xl pointer-events-none" />
              </>
            )}

            <div className="max-w-6xl mx-auto relative z-10 space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-7 space-y-3.5">
                  <SectionBadge
                    icon={Icon}
                    label={`${section.code} • ${section.badge}`}
                    dark={isDark}
                  />
                  <h2
                    className={`font-display font-black text-2xl sm:text-4xl tracking-tight ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {section.intro}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {section.items.map((item) => (
                  <article
                    key={item.question}
                    className={
                      isDark
                        ? 'rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-7 space-y-3 hover:border-[#00D2FF]/40 transition-colors'
                        : 'glass-card rounded-3xl p-6 sm:p-7 space-y-3'
                    }
                  >
                    <h3
                      className={`font-display font-bold text-lg sm:text-xl leading-snug ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {item.question}
                    </h3>
                    <p
                      className={`text-sm sm:text-base leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {item.answer}
                    </p>
                    {item.linkTo && item.linkLabel && (
                      <div className="pt-1">
                        <Link
                          to={item.linkTo}
                          className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold transition-colors ${
                            isDark
                              ? 'text-[#00D2FF] hover:text-white'
                              : 'text-[#0066FF] hover:text-[#7928CA]'
                          }`}
                        >
                          <span>{item.linkLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* FINAL CONSULTATION CTA */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#070B19] text-white relative overflow-hidden text-center bg-grid-dark">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-[#0066FF]/20 via-[#7928CA]/20 to-[#FF0080]/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-7">
          <SectionBadge icon={Sparkles} label="Need Tailored Guidance?" dark />

          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06]">
            Still Have Specific Questions About Your{' '}
            <span className="crivorra-gradient-vibrant">Digital Growth?</span>
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            Share your website and goals with CRIVORRA to get a clear, practical perspective on SEO, paid ads, web foundations, or AI workflows.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenProjectPlanner}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#0066FF] to-[#7928CA] text-white font-display font-bold text-sm sm:text-base hover:shadow-2xl hover:shadow-blue-500/35 hover:scale-[1.03] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5 border border-white/15"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              to="/#fnaq"
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Watch Video FAQs</span>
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
