import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Facebook,
  HelpCircle,
  Instagram,
  Layers,
  Linkedin,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { SeoHead } from '../common/SeoHead';
import { CONTACT_SEO } from '../../seo/routes';

interface ContactPageProps {
  onOpenProjectPlanner: () => void;
}

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const SERVICE_INTEREST_OPTIONS = [
  'Digital Marketing Strategy',
  'Search Engine Optimization',
  'Google Ads & PPC',
  'Meta Ads',
  'Social Media Marketing',
  'Website Development',
  'AI Automation',
  'GEO & AEO',
];

const SOCIAL_CHANNELS = [
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/crivorra-digital-899230436/',
  },
  {
    name: 'Instagram',
    icon: Instagram,
    href: 'https://www.instagram.com/crivorra?stkn=MTBkOWc3dWpxaHN4Zg==',
  },
  {
    name: 'Facebook',
    icon: Facebook,
    href: 'https://facebook.com/crivorra',
  },
  {
    name: 'YouTube',
    icon: Youtube,
    href: 'https://youtube.com/@crivorra',
  },
];

const AFTER_ENQUIRY_STEPS = [
  {
    step: '01',
    title: 'Enquiry Review',
    description:
      'We read your project summary, target markets, and selected services to understand your immediate business objectives.',
  },
  {
    step: '02',
    title: 'Website & Channel Context',
    description:
      'If you shared a website or brand profile, we inspect its current structure, search visibility, and user flow before speaking.',
  },
  {
    step: '03',
    title: 'Consultation & Alignment',
    description:
      'We connect to discuss priorities, clarify questions on channels or timelines, and confirm what deliverables fit best.',
  },
  {
    step: '04',
    title: 'Focused Roadmap',
    description:
      'You receive a clear, practical recommendation outlining recommended scope, channel priorities, and next implementation steps.',
  },
];

const INITIAL_FORM_STATE: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  website: '',
  message: '',
};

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

export const ContactPage: React.FC<ContactPageProps> = ({
  onOpenProjectPlanner,
}) => {
  const [formData, setFormData] = useState<ContactFormState>(INITIAL_FORM_STATE);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
  };

  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      errors.name = 'Please enter your name.';
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!trimmedMessage || trimmedMessage.length < 10) {
      errors.message =
        'Please share a brief overview of your business or project goals (at least 10 characters).';
    }

    return errors;
  };

  const handleFieldChange = (field: keyof ContactFormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'name' || field === 'email' || field === 'message') {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/project-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          services: selectedServices,
          budget: 'Custom / Flexible',
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() || undefined,
          company: formData.company.trim() || undefined,
          website: formData.website.trim() || undefined,
          message: formData.message.trim(),
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(
          result.error ||
            'Unable to send your enquiry right now. Please try again or email contact@crivorra.com.',
        );
      }

      setIsSubmitted(true);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to send your enquiry right now. Please check your connection and try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setSelectedServices([]);
    setFieldErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#FCFCFD] text-[#0A0F1D]">
      <SeoHead {...CONTACT_SEO} />

      {/* 1. HERO & CONTACT WORKSPACE */}
      <section className="relative pt-32 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-subtle border-b border-slate-200/80">
        <div className="absolute top-12 -left-28 w-96 h-96 rounded-full bg-gradient-to-br from-[#0066FF]/12 via-[#00D2FF]/6 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-20 -right-24 w-[420px] h-[420px] rounded-full bg-gradient-to-bl from-[#7928CA]/10 via-[#FF0080]/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-12">
          {/* Breadcrumb Bar */}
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
              <span className="text-[#0066FF] font-bold">Contact</span>
            </nav>
          </div>

          {/* Hero Heading */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-4xl mx-auto text-center space-y-5"
          >
            <SectionBadge
              icon={MessageSquare}
              label="Consultation & Project Enquiries"
            />

            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-slate-900">
              Contact{' '}
              <span className="crivorra-gradient-vibrant">CRIVORRA</span> to
              Discuss Your Digital Growth
            </h1>

            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Share your business goals, website, or current marketing priorities to start a practical conversation around SEO, Google Ads, Meta Ads, social media, web development, or AI workflow automation.
            </p>
          </motion.div>

          {/* Direct Contact Options + Enquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Direct Contact Info */}
            <div className="lg:col-span-5 space-y-5">
              <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h2 className="font-display font-extrabold text-2xl text-slate-900">
                    Direct Contact Options
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Submit the enquiry form alongside this panel, email us directly, or open the step-by-step scope planner if you want to outline service tiers first.
                  </p>
                </div>

                {/* Email Card */}
                <a
                  href="mailto:contact@crivorra.com"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-[#0066FF]/50 hover:bg-blue-50/40 transition-all group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Official Email
                    </div>
                    <div className="font-display font-bold text-base text-slate-900 group-hover:text-[#0066FF] transition-colors">
                      contact@crivorra.com
                    </div>
                  </div>
                </a>

                {/* Phone Card */}
                <a
                  href="tel:+919893509493"
                  className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/90 hover:border-[#0066FF]/50 hover:bg-blue-50/40 transition-all group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#0066FF]/10 text-[#0066FF] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Direct Contact Number
                    </div>
                    <div className="font-display font-bold text-base text-slate-900 group-hover:text-[#0066FF] transition-colors">
                      +91 9893509493
                    </div>
                  </div>
                </a>

                {/* Interactive Scope Planner CTA */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0A0F1D] to-slate-900 text-white space-y-3">
                  <div className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#00D2FF]">
                    Guided Scope Option
                  </div>
                  <h3 className="font-display font-bold text-lg">
                    Prefer the guided 3-step project planner?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Choose specific channels and an expected monthly budget range in our interactive planner modal.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenProjectPlanner}
                    className="w-full py-3 px-5 rounded-full bg-white text-[#0A0F1D] hover:bg-[#0066FF] hover:text-white font-display font-bold text-xs sm:text-sm transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Open Scope Planner</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Verified Social Profiles */}
                <div className="space-y-3 pt-2 border-t border-slate-200/80">
                  <div className="font-mono-code text-xs font-bold uppercase tracking-wider text-slate-500">
                    Official Social Channels
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {SOCIAL_CHANNELS.map((channel) => {
                      const Icon = channel.icon;
                      return (
                        <a
                          key={channel.name}
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-700 hover:text-white hover:bg-[#0066FF] hover:border-[#0066FF] transition-all"
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{channel.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Project Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 p-6 sm:p-8">
                {isSubmitted ? (
                  <div
                    role="status"
                    className="py-10 text-center space-y-5 max-w-md mx-auto"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="font-display font-extrabold text-2xl text-slate-900">
                        Project Enquiry Received
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Thank you,{' '}
                        <span className="font-semibold text-slate-900">
                          {formData.name}
                        </span>
                        . Your enquiry has been submitted for{' '}
                        <span className="font-semibold text-[#0066FF]">
                          {formData.email}
                        </span>
                        .
                      </p>
                    </div>
                    {selectedServices.length > 0 && (
                      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-left text-xs space-y-1">
                        <div className="font-mono-code font-bold text-slate-500 uppercase">
                          Selected Service Interests
                        </div>
                        <div className="font-semibold text-slate-800">
                          {selectedServices.join(', ')}
                        </div>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 rounded-full bg-[#0A0F1D] text-white text-sm font-bold hover:bg-[#0066FF] transition-colors cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="space-y-1 border-b border-slate-100 pb-4">
                      <h2 className="font-display font-extrabold text-2xl text-slate-900">
                        Send a Project Enquiry
                      </h2>
                      <p className="text-sm text-slate-600">
                        Fields marked with * are required so we can review your request and reply accurately.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-slate-700 mb-1.5"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          maxLength={100}
                          autoComplete="name"
                          value={formData.name}
                          onChange={(e) =>
                            handleFieldChange('name', e.target.value)
                          }
                          aria-invalid={Boolean(fieldErrors.name)}
                          placeholder="Full name"
                          className={`w-full px-4 py-3 text-sm rounded-xl border bg-white text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                            fieldErrors.name
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                              : 'border-slate-200 focus:border-[#0066FF] focus:ring-[#0066FF]/20'
                          }`}
                        />
                        {fieldErrors.name && (
                          <p className="mt-1 text-xs text-red-600" role="alert">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-bold text-slate-700 mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          maxLength={120}
                          autoComplete="email"
                          value={formData.email}
                          onChange={(e) =>
                            handleFieldChange('email', e.target.value)
                          }
                          aria-invalid={Boolean(fieldErrors.email)}
                          placeholder="you@company.com"
                          className={`w-full px-4 py-3 text-sm rounded-xl border bg-white text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                            fieldErrors.email
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                              : 'border-slate-200 focus:border-[#0066FF] focus:ring-[#0066FF]/20'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-xs text-red-600" role="alert">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold text-slate-700 mb-1.5"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          maxLength={20}
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            handleFieldChange('phone', e.target.value)
                          }
                          placeholder="Optional phone number"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-bold text-slate-700 mb-1.5"
                        >
                          Company / Brand Name
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          maxLength={120}
                          autoComplete="organization"
                          value={formData.company}
                          onChange={(e) =>
                            handleFieldChange('company', e.target.value)
                          }
                          placeholder="Optional company name"
                          className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-website"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        Website or Social Profile
                      </label>
                      <input
                        id="contact-website"
                        type="text"
                        maxLength={200}
                        value={formData.website}
                        onChange={(e) =>
                          handleFieldChange('website', e.target.value)
                        }
                        placeholder="https://yourwebsite.com or social handle"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                    </div>

                    <fieldset className="space-y-2">
                      <legend className="block text-xs font-bold text-slate-700">
                        Service Interest
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {SERVICE_INTEREST_OPTIONS.map((service) => {
                          const isSelected = selectedServices.includes(service);
                          return (
                            <button
                              key={service}
                              type="button"
                              onClick={() => toggleService(service)}
                              aria-pressed={isSelected}
                              className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#0066FF] text-white border-[#0066FF] shadow-xs'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0066FF]/50 hover:bg-blue-50/40'
                              }`}
                            >
                              {service}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-slate-700 mb-1.5"
                      >
                        Business &amp; Project Details *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        maxLength={1000}
                        value={formData.message}
                        onChange={(e) =>
                          handleFieldChange('message', e.target.value)
                        }
                        aria-invalid={Boolean(fieldErrors.message)}
                        placeholder="Describe your products or services, target markets, and what you want to achieve..."
                        className={`w-full px-4 py-3 text-sm rounded-xl border bg-white text-slate-900 focus:outline-none focus:ring-2 transition-all resize-y ${
                          fieldErrors.message
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-slate-200 focus:border-[#0066FF] focus:ring-[#0066FF]/20'
                        }`}
                      />
                      {fieldErrors.message && (
                        <p className="mt-1 text-xs text-red-600" role="alert">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 flex items-start gap-2.5"
                      >
                        <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-7 rounded-full bg-gradient-to-r from-[#0066FF] via-[#7928CA] to-[#FF0080] text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5 disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Project Enquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT HAPPENS AFTER AN ENQUIRY */}
      <section
        id="enquiry-process"
        className="py-16 sm:py-22 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <SectionBadge icon={Compass} label="Consultation Process" />
            <h2 className="font-display font-black text-2xl sm:text-4xl text-slate-900 tracking-tight">
              What Happens After You Submit an Enquiry
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every project starts with context and clear communication rather than generic sales templates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AFTER_ENQUIRY_STEPS.map((item) => (
              <div
                key={item.step}
                className="glass-card glass-card-hover rounded-3xl p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0066FF] to-[#7928CA] text-white font-mono-code text-xs font-bold flex items-center justify-center">
                  {item.step}
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CONTEXTUAL RESOURCES */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <SectionBadge icon={Layers} label="Helpful Resources" />
            <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-900 tracking-tight">
              Explore Before Reaching Out
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/services/"
              className="glass-card glass-card-hover rounded-3xl p-6 space-y-3 group"
            >
              <Layers className="w-5 h-5 text-[#0066FF]" />
              <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-[#0066FF] transition-colors">
                Digital Marketing Services
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Review our full scope across SEO, Google Ads, Meta Ads, social media, website development, AI automation, and GEO/AEO.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF]">
                <span>Explore Services</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              to="/questions/"
              className="glass-card glass-card-hover rounded-3xl p-6 space-y-3 group"
            >
              <HelpCircle className="w-5 h-5 text-[#7928CA]" />
              <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-[#0066FF] transition-colors">
                Questions &amp; Answers
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Read practical answers about timelines, conversion tracking, SEO foundations, ad budgeting considerations, and project setup.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF]">
                <span>Read FAQs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            <Link
              to="/about/"
              className="glass-card glass-card-hover rounded-3xl p-6 space-y-3 group"
            >
              <Compass className="w-5 h-5 text-[#FF0080]" />
              <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-[#0066FF] transition-colors">
                About CRIVORRA
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Learn how CRIVORRA connects marketing strategy, technical engineering, and transparent measurement for growing businesses.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0066FF]">
                <span>About Us</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FINAL CONSULTATION CTA */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#070B19] text-white relative overflow-hidden text-center bg-grid-dark">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-[#0066FF]/20 via-[#7928CA]/20 to-[#FF0080]/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-7">
          <SectionBadge icon={Sparkles} label="Ready to Begin?" dark />

          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06]">
            Plan Your Next{' '}
            <span className="crivorra-gradient-vibrant">Digital Growth</span>{' '}
            Milestone
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed">
            Whether you need technical SEO, search or Meta campaigns, a conversion-ready website, or workflow automation, we are ready to discuss your goals.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenProjectPlanner}
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#0066FF] to-[#7928CA] text-white font-display font-bold text-sm sm:text-base hover:shadow-2xl hover:shadow-blue-500/35 hover:scale-[1.03] transition-all cursor-pointer inline-flex items-center justify-center gap-2.5 border border-white/15"
            >
              <span>Launch Scope Planner</span>
              <ArrowRight className="w-4 h-4" />
            </button>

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
