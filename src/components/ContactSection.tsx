import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Copy, Check, ExternalLink } from 'lucide-react';
import { INSTAGRAM_URL, SERVICES, ServiceId } from '../data/sikkimFluxData';

interface ContactSectionProps {
  preselectedService: ServiceId | 'package';
}

interface StoredEnquiry {
  refId: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  brief: string;
  marketingConsent: boolean;
  submittedAt: string;
}

const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000+',
];

const TIMELINE_OPTIONS = [
  'Flexible / Exploring',
  'Immediately (within 2 weeks)',
  'Next 1 month',
  'Next quarter',
];

const STORAGE_KEY = 'sikkim_flux_enquiries_v1';

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [mode, setMode] = useState<'project' | 'careers'>('project');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(preselectedService);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [brief, setBrief] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<StoredEnquiry | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    setService(preselectedService);
    setMode('project');
  }, [preselectedService]);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedBrief = brief.trim();

    if (!trimmedName) {
      setError('Please enter your name or business name.');
      return;
    }

    if (!trimmedEmail && !trimmedPhone) {
      setError('Please provide at least one contact method (email address or phone number).');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedPhone && !/^[+\d][\d\s-]{6,17}$/.test(trimmedPhone)) {
      setError('Please enter a valid phone number.');
      return;
    }

    if (!service) {
      setError('Please select a service or complete package.');
      return;
    }

    if (trimmedBrief.length < 15) {
      setError('Please share a brief summary of your project (at least 15 characters).');
      return;
    }

    if (!privacyAccepted) {
      setError('Please acknowledge the privacy notice before submitting your brief.');
      return;
    }

    const serviceLabel =
      mode === 'careers'
        ? 'Careers / General Interest'
        : service === 'package'
        ? 'Complete 360° Marketing & Growth Package'
        : SERVICES.find((s) => s.id === service)?.title || service;

    const refId = `SF-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: StoredEnquiry = {
      refId,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      service: serviceLabel,
      budget: mode === 'careers' ? 'N/A' : budget,
      timeline,
      brief: trimmedBrief,
      marketingConsent,
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as StoredEnquiry[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
    } catch {
      // Proceed even if storage quota is restricted
    }

    setSubmitted(record);
  };

  const handleCopyBrief = () => {
    if (!submitted) return;
    const text = [
      `SIKKIM FLUX Brief (${submitted.refId})`,
      `Name / Business: ${submitted.name}`,
      submitted.email ? `Email: ${submitted.email}` : null,
      submitted.phone ? `Phone: ${submitted.phone}` : null,
      `Interest: ${submitted.service}`,
      submitted.budget !== 'N/A' ? `Budget: ${submitted.budget}` : null,
      `Timeline: ${submitted.timeline}`,
      `Brief: ${submitted.brief}`,
    ]
      .filter(Boolean)
      .join('\n');

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 1800);
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setPhone('');
    setBrief('');
    setPrivacyAccepted(false);
    setMarketingConsent(false);
    setError(null);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 md:py-28 px-4 sm:px-5 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left column: Official contact framing */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div>
              <p className="text-xs font-medium text-[#F9DC28] mb-3">Contact &amp; Enquiries</p>
              <h2 className="font-display font-extrabold text-[clamp(1.85rem,1.2rem+3vw,3rem)] leading-[1.06] tracking-[-0.025em] text-white mb-4">
                Let&apos;s grow together.
              </h2>
              <p className="text-base leading-relaxed text-[#b8b8b8]">
                Tell us about your brand, campaign, event, or digital platform. Every enquiry
                receives a tailored scope and clear quotation.
              </p>
            </div>

            <div className="space-y-5 pt-6 border-t border-white/10">
              <div>
                <p className="text-xs text-[#9a9a9a] mb-1">Instagram</p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-display font-bold text-lg text-white hover:text-[#F9DC28] transition-colors"
                >
                  <span>@sikkimflux</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
              <div>
                <p className="text-xs text-[#9a9a9a] mb-1">Base of Operations</p>
                <p className="text-sm text-white">Sikkim, India</p>
              </div>
              <div>
                <p className="text-xs text-[#9a9a9a] mb-1">Direct Phone &amp; Official Email</p>
                <p className="text-sm text-[#9a9a9a]">
                  Confirmed official phone, WhatsApp number, email, and downloadable company deck
                  will be connected prior to live launch.
                </p>
              </div>
            </div>

            {/* Subtle mode switch for Project Brief vs General Careers Interest */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-xs text-[#9a9a9a] mb-3">Select enquiry type</p>
              <div className="flex w-full sm:inline-flex sm:w-auto gap-1 p-1 rounded-lg bg-[#161616] border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMode('project');
                    setSubmitted(null);
                    setError(null);
                  }}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-3 sm:px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'project'
                      ? 'bg-[#F9DC28] text-[#101010]'
                      : 'text-[#b8b8b8] hover:text-white'
                  }`}
                >
                  Start a project
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('careers');
                    setSubmitted(null);
                    setError(null);
                  }}
                  className={`flex-1 sm:flex-initial min-h-[40px] px-3 sm:px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'careers'
                      ? 'bg-[#F9DC28] text-[#101010]'
                      : 'text-[#b8b8b8] hover:text-white'
                  }`}
                >
                  Careers interest
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Validated Project Brief Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-6 md:p-9 rounded-xl bg-[#161616] border border-white/10">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={24} className="text-[#F9DC28] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-[#F9DC28] tabular-nums mb-1">
                        Reference {submitted.refId}
                      </p>
                      <h3 className="font-display font-bold text-2xl text-white">
                        Brief saved for follow-up
                      </h3>
                      <p className="text-sm text-[#b8b8b8] mt-1">
                        Thank you, {submitted.name}. Your brief is stored in this browser preview.
                        Copy the summary below to send directly to @sikkimflux until the live mail
                        endpoint is connected.
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-lg bg-[#101010] border border-white/10 space-y-2 text-sm">
                    <p className="text-white font-semibold">{submitted.service}</p>
                    <p className="text-[#9a9a9a]">
                      {submitted.email || submitted.phone}
                      {submitted.budget !== 'N/A' && (
                        <>
                          <span className="mx-2" aria-hidden="true">·</span>
                          {submitted.budget}
                        </>
                      )}
                      <span className="mx-2" aria-hidden="true">·</span>
                      {submitted.timeline}
                    </p>
                    <p className="text-[#d4d4d4] pt-2 border-t border-white/10">{submitted.brief}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-bold text-[#101010] bg-[#F9DC28] hover:bg-[#f2d10e] rounded-md transition-colors cursor-pointer"
                    >
                      {copiedBrief ? <Check size={16} /> : <Copy size={16} />}
                      <span>{copiedBrief ? 'Brief copied' : 'Copy formatted brief'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="w-full sm:w-auto px-5 py-3 min-h-[44px] text-sm font-semibold text-white border border-white/20 hover:border-white/50 rounded-md transition-colors cursor-pointer"
                    >
                      Submit another brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={validateAndSubmit} className="space-y-5" noValidate>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                    <h3 className="font-display font-bold text-xl text-white">
                      {mode === 'project' ? 'Project brief' : 'General expression of interest'}
                    </h3>
                    <span className="text-xs text-[#9a9a9a]">All required fields marked *</span>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-md bg-red-950/60 border border-red-400/40 text-sm text-red-100"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="sf-name"
                      className="block text-xs font-semibold text-white mb-2"
                    >
                      {mode === 'project' ? 'Name / Business *' : 'Full name *'}
                    </label>
                    <input
                      id="sf-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={mode === 'project' ? 'e.g. Alpine Retreat Gangtok' : 'Your full name'}
                      maxLength={100}
                      required
                      className="w-full min-h-[44px] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#737373] bg-[#101010] border border-white/15 rounded-md focus:border-[#F9DC28] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sf-email"
                        className="block text-xs font-semibold text-white mb-2"
                      >
                        Email address
                      </label>
                      <input
                        id="sf-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@business.com"
                        className="w-full min-h-[44px] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#737373] bg-[#101010] border border-white/15 rounded-md focus:border-[#F9DC28] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sf-phone"
                        className="block text-xs font-semibold text-white mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="sf-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="w-full min-h-[44px] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#737373] bg-[#101010] border border-white/15 rounded-md focus:border-[#F9DC28] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-[#9a9a9a] -mt-2">
                    Provide at least one valid contact method (email or phone).
                  </p>

                  {mode === 'project' && (
                    <>
                      <div>
                        <label
                          htmlFor="sf-service"
                          className="block text-xs font-semibold text-white mb-2"
                        >
                          Service needed *
                        </label>
                        <select
                          id="sf-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full min-h-[44px] px-4 py-3 text-base sm:text-sm text-white bg-[#101010] border border-white/15 rounded-md focus:border-[#F9DC28] focus:outline-none transition-colors"
                        >
                          <option value="package">Complete 360° Marketing &amp; Growth Package</option>
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.index}. {s.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="sf-budget"
                            className="block text-xs font-semibold text-white mb-2"
                          >
                            Estimated budget (optional)
                          </label>
                          <select
                            id="sf-budget"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            className="w-full min-h-[44px] px-4 py-3 text-base sm:text-sm text-white bg-[#101010] border border-white/15 rounded-md focus:border-[#F9DC28] focus:outline-none transition-colors"
                          >
                            {BUDGET_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="sf-timeline"
                            className="block text-xs font-semibold text-white mb-2"
                          >
                            Preferred start (optional)
                          </label>
                          <select
                            id="sf-timeline"
                            value={timeline}
                            onChange={(e) => setTimeline(e.target.value)}
                            className="w-full min-h-[44px] px-4 py-3 text-base sm:text-sm text-white bg-[#101010] border border-white/15 rounded-md focus:border-[#F9DC28] focus:outline-none transition-colors"
                          >
                            {TIMELINE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="sf-brief" className="text-xs font-semibold text-white">
                        {mode === 'project' ? 'Project brief *' : 'Skillset & portfolio link *'}
                      </label>
                      <span className="font-mono text-[11px] text-[#9a9a9a] tabular-nums">
                        {brief.length} / 600
                      </span>
                    </div>
                    <textarea
                      id="sf-brief"
                      rows={4}
                      maxLength={600}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder={
                        mode === 'project'
                          ? 'Describe your goals, target audience, deliverables, or event dates...'
                          : 'Share your discipline (filmmaking, design, ads, web, event management) and relevant links...'
                      }
                      required
                      className="w-full px-4 py-3 text-base sm:text-sm text-white placeholder:text-[#737373] bg-[#101010] border border-white/15 rounded-md focus:border-[#F9DC28] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <label className="flex items-start gap-3 py-1.5 text-xs text-[#b8b8b8] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacyAccepted}
                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                        className="mt-0.5 accent-[#F9DC28] w-4 h-4 shrink-0"
                      />
                      <span>
                        I acknowledge the privacy notice regarding the handling of my enquiry
                        details. *
                      </span>
                    </label>
                    <label className="flex items-start gap-3 py-1.5 text-xs text-[#9a9a9a] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                        className="mt-0.5 accent-[#F9DC28] w-4 h-4 shrink-0"
                      />
                      <span>
                        Optional: Keep me updated about SIKKIM FLUX news and SIKKIMOVA milestones.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-bold text-[#101010] bg-[#F9DC28] hover:bg-[#f2d10e] rounded-md transition-colors cursor-pointer"
                  >
                    <span>
                      {mode === 'project' ? 'Submit project brief' : 'Send interest'}
                    </span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
