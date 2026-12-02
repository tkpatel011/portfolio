import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { personalDetails } from '../data/portfolioData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [copied, setCopied] = useState(false);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const isEmailServiceConfigured = Boolean(serviceId && templateId && publicKey);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }
    return errors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalDetails.handles.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = formData.subject.trim() || 'Portfolio Inquiry';
    const body = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`;
    return `mailto:${personalDetails.handles.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: '', text: '' });

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatusMsg({
        type: 'error',
        text: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    if (!isEmailServiceConfigured) {
      setStatusMsg({
        type: 'error',
        text: 'Direct form delivery is not configured in this environment. Please email me directly at kalolatej007@gmail.com.',
      });
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim() || 'Portfolio Contact Message',
          message: formData.message.trim(),
          to_email: personalDetails.handles.email,
        },
        publicKey
      );
      setStatusMsg({
        type: 'success',
        text: 'Message sent successfully. Thank you for reaching out — I will respond shortly.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
      setFieldErrors({});
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Could not deliver message through the form right now. Please email me directly using the address on the left.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-10 sm:py-16 lg:py-20 bg-[var(--bg-secondary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.35 }}
          className="max-w-2xl space-y-2"
        >
          <p className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Contact
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Open to Software Development Engineer internships, full-stack engineering roles, and technical collaborations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Contact Details & Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-5 surface-card p-5 sm:p-7 space-y-4 sm:space-y-5"
          >
            <h3 className="text-lg font-bold text-[var(--text-primary)] pb-3 border-b border-[var(--border-subtle)]">
              Contact Information
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <a
                  href={personalDetails.socials.email}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="p-2.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-[var(--text-muted)]">Email</div>
                    <div className="text-sm font-mono font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                      {personalDetails.handles.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="p-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[var(--text-muted)]">Location</div>
                  <div className="text-sm font-medium text-[var(--text-primary)]">
                    {personalDetails.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Profiles
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalDetails.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-sm font-semibold text-[var(--text-primary)] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <FaGithub className="w-4 h-4" />
                    GitHub
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </a>

                <a
                  href={personalDetails.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-sm font-semibold text-[var(--text-primary)] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <FaLinkedin className="w-4 h-4" />
                    LinkedIn
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="lg:col-span-7 surface-card p-5 sm:p-7 space-y-4 sm:space-y-5"
          >
            <h3 className="text-lg font-bold text-[var(--text-primary)] pb-3 border-b border-[var(--border-subtle)]">
              Send a Direct Message
            </h3>

            {statusMsg.text && (
              <div
                role="status"
                aria-live="polite"
                className={`p-4 rounded-xl text-sm flex items-start gap-2.5 border ${
                  statusMsg.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25'
                    : 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25'
                }`}
              >
                {statusMsg.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1.5">
                  <p>{statusMsg.text}</p>
                  {statusMsg.type === 'error' && (
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                    >
                      <span>Open in Email Client</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[var(--text-secondary)]"
                  >
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="text-xs text-rose-600 dark:text-rose-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text-secondary)]"
                  >
                    Your Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="text-xs text-rose-600 dark:text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Internship / Software Engineering Opportunity"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[var(--text-secondary)]"
                >
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Share details about the role, team, or project..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none resize-none transition-colors"
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="text-xs text-rose-600 dark:text-rose-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-on-solid)] text-sm sm:text-base font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                <Send className="w-4 h-4" />
                <span>{sending ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
