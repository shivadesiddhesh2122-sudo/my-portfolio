import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  User,
} from 'lucide-react';
import { portfolioConfig } from '@/src/data/portfolio';
import { SectionHeader } from '@/src/components/SectionHeader';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'error';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

export function Contact() {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isSubmittingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (isSubmittingRef.current || status === 'submitting') {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!isEmailJsConfigured) {
      setStatus('error');
      setFeedbackMsg(
        'Email service is not configured yet. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.'
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus('submitting');
    setFeedbackMsg('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          user_name: form.fullName.trim(),
          user_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setStatus('sent');
      setFeedbackMsg('Thank you! Your message has been sent directly.');
      setForm({ fullName: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedbackMsg(
        'Unable to send your message right now. Please try again in a moment.'
      );
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === 'sent' || status === 'error') {
      setStatus('idle');
      setFeedbackMsg('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: focus the form if clipboard is unavailable
      nameInputRef.current?.focus();
    }
  };

  const focusForm = () => {
    nameInputRef.current?.focus();
  };

  const hasExp = portfolioConfig.experience.length > 0;

  return (
    <section
      id="contact"
      className={`border-b border-zinc-800/80 py-20 sm:py-24 ${
        hasExp ? 'bg-[#0b0b0e]' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index={hasExp ? '07' : '06'}
          eyebrow="Get In Touch"
          title="Let's Work Together."
          description="I'm open to internship opportunities, entry-level positions, collaborations, and interesting technology projects."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Information & Direct Actions */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#111115] p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-50">
                  Direct Contact
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Send a message directly using the form or reach out via email for roles in Data Analytics, Business Intelligence, Python, or Software Development.
                </p>
              </div>

              <div className="space-y-4 border-t border-zinc-800/80 pt-5">
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <div>
                    <div className="text-xs text-zinc-500">Full Name</div>
                    <div className="text-sm font-medium text-zinc-100">
                      {portfolioConfig.fullName}
                    </div>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <div className="min-w-0">
                      <div className="text-xs text-zinc-500">Email</div>
                      <div className="text-sm font-medium text-zinc-100 break-all">
                        {portfolioConfig.contact.email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 text-[11px] font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-zinc-800/80 pt-6">
              <button
                type="button"
                onClick={focusForm}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Write Message</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={portfolioConfig.social.linkedinUrl || '#linkedin'}
                  target={portfolioConfig.social.linkedinUrl ? '_blank' : undefined}
                  rel={portfolioConfig.social.linkedinUrl ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white whitespace-nowrap"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={portfolioConfig.social.githubUrl || '#github'}
                  target={portfolioConfig.social.githubUrl ? '_blank' : undefined}
                  rel={portfolioConfig.social.githubUrl ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white whitespace-nowrap"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Direct EmailJS Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-zinc-800/90 bg-[#111115] p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-fullName"
                    name="user_name"
                    type="text"
                    disabled={status === 'submitting'}
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Your full name"
                    className={`min-h-[44px] w-full rounded-lg border bg-[#09090b] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none disabled:opacity-60 ${
                      errors.fullName
                        ? 'border-red-500/80 focus:border-red-400'
                        : 'border-zinc-800 focus:border-blue-500'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="user_email"
                    type="email"
                    disabled={status === 'submitting'}
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    className={`min-h-[44px] w-full rounded-lg border bg-[#09090b] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none disabled:opacity-60 ${
                      errors.email
                        ? 'border-red-500/80 focus:border-red-400'
                        : 'border-zinc-800 focus:border-blue-500'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  disabled={status === 'submitting'}
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className={`min-h-[44px] w-full rounded-lg border bg-[#09090b] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none disabled:opacity-60 ${
                    errors.subject
                      ? 'border-red-500/80 focus:border-red-400'
                      : 'border-zinc-800 focus:border-blue-500'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  disabled={status === 'submitting'}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share details about the role, team, or project..."
                  className={`w-full rounded-lg border bg-[#09090b] p-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none disabled:opacity-60 ${
                    errors.message
                      ? 'border-red-500/80 focus:border-red-400'
                      : 'border-zinc-800 focus:border-blue-500'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {/* Submission Status Banner */}
              {status === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-800/70 bg-emerald-950/30 p-3.5 text-xs text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-900/60 bg-red-950/20 p-3.5 text-xs text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span className="leading-relaxed">{feedbackMsg}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="text-xs text-zinc-500">
                  Messages are delivered directly without leaving this page.
                </span>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
