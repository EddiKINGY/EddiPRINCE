import React, { useState } from 'react';
import { PageRoute } from '../types';
import { AUTHORITATIVE_CONTACT } from '../config/contact';
import { Mail, Send, Check, Copy, AlertCircle, Loader2, RotateCcw, ExternalLink } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { dispatchContactInquiry, analytics } from '../services';

interface ContactViewProps {
  onNavigate: (page: PageRoute, itemId?: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Architecture & Systems');
  const [message, setMessage] = useState('');

  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'failure'>('idle');
  const [dispatchRef, setDispatchRef] = useState('');
  const [failureError, setFailureError] = useState('');

  const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = isValidEmail(email);
  const isMessageValid = message.trim().length >= 15;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(AUTHORITATIVE_CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBlur = (field: 'name' | 'email' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      return;
    }

    setStatus('submitting');
    setFailureError('');

    try {
      const result = await dispatchContactInquiry({
        name,
        email,
        topic,
        message,
      });

      if (result.success) {
        setDispatchRef(result.refId);
        setStatus('success');
      } else {
        setStatus('failure');
        setFailureError(result.error || 'Unable to complete dispatch.');
      }
    } catch {
      setStatus('failure');
      setFailureError('Unable to record dispatch. Please use the direct mail link below.');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setTopic('Architecture & Systems');
    setTouched({});
    setStatus('idle');
    setDispatchRef('');
    setFailureError('');
  };

  const mailtoFallback = `mailto:${AUTHORITATIVE_CONTACT.email}?subject=${encodeURIComponent(`[${topic}] from ${name}`)}&body=${encodeURIComponent(message)}`;

  return (
    <div className="space-y-12 sm:space-y-14 py-8 sm:py-12 max-w-4xl mx-auto">
      <Breadcrumb
        items={[
          { label: 'Home', page: 'home' },
          { label: 'Contact & Inquiries' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-[#0F766E] dark:text-[#34D399]">
          Direct Correspondence
        </p>

        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#111214] dark:text-white tracking-tight">
          Contact &amp; Inquiries
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
          Direct communication channels to reach Eddi Prince for software architecture inquiries, collaboration, research dialogue, or technical critique.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7 bg-white dark:bg-[#121418] border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 sm:p-8">
          {status === 'success' ? (
            <div role="status" aria-live="polite" className="space-y-6">
              <div className="flex items-center gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-5">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-[#0F766E] dark:text-[#34D399] shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#111214] dark:text-neutral-100">
                    Dispatch Logged
                  </h2>
                  <div className="text-xs text-neutral-500">
                    Reference: <span className="font-mono-code font-medium text-[#111214] dark:text-neutral-200">{dispatchRef}</span>
                  </div>
                </div>
              </div>

              <div className="text-sm text-neutral-600 dark:text-neutral-300 space-y-2 leading-relaxed">
                <p>
                  Thank you, <strong className="text-[#111214] dark:text-white">{name}</strong>. Your note has been delivered into my primary triage queue under <em className="text-[#111214] dark:text-neutral-100">{topic}</em>.
                </p>
                <p className="text-xs text-neutral-500">
                  Thoughtful architectural questions and project inquiries typically receive a direct response within 48 to 72 hours.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white"
                >
                  Return to Home
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-medium text-[#111214] dark:text-neutral-200 hover:underline inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Send another message</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {status === 'failure' && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 space-y-2"
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    <span>Message Transmission Failed</span>
                  </div>
                  <p>{failureError}</p>
                  <div className="pt-1 flex flex-wrap gap-2">
                    <a
                      href={mailtoFallback}
                      className="px-3 py-1.5 rounded-lg bg-amber-800 text-white dark:bg-amber-200 dark:text-neutral-950 text-xs font-medium inline-flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3" />
                      <span>Send Via Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="px-3 py-1.5 rounded-lg border border-amber-400 dark:border-amber-700 text-xs"
                    >
                      Dismiss &amp; Retry
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <label htmlFor="name-input" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Your Name *
                  </label>
                  {touched.name && !isNameValid && (
                    <span id="name-error" className="text-xs text-amber-700 dark:text-amber-400">
                      At least 2 characters
                    </span>
                  )}
                </div>
                <input
                  id="name-input"
                  type="text"
                  required
                  disabled={status === 'submitting'}
                  aria-invalid={touched.name && !isNameValid}
                  aria-describedby={touched.name && !isNameValid ? 'name-error' : undefined}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => handleBlur('name')}
                  placeholder="Chinedu Okafor"
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border text-[#111214] dark:text-neutral-100 text-sm focus:outline-none disabled:opacity-60 ${
                    touched.name && !isNameValid
                      ? 'border-amber-500/80 dark:border-amber-400/80'
                      : 'border-neutral-300 dark:border-neutral-700 focus:border-[#111214] dark:focus:border-white'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <label htmlFor="email-input" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Your Email *
                  </label>
                  {touched.email && !isEmailValid && (
                    <span id="email-error" className="text-xs text-amber-700 dark:text-amber-400">
                      Valid email required
                    </span>
                  )}
                </div>
                <input
                  id="email-input"
                  type="email"
                  required
                  disabled={status === 'submitting'}
                  aria-invalid={touched.email && !isEmailValid}
                  aria-describedby={touched.email && !isEmailValid ? 'email-error' : undefined}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="name@domain.com"
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border text-[#111214] dark:text-neutral-100 text-sm focus:outline-none disabled:opacity-60 ${
                    touched.email && !isEmailValid
                      ? 'border-amber-500/80 dark:border-amber-400/80'
                      : 'border-neutral-300 dark:border-neutral-700 focus:border-[#111214] dark:focus:border-white'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="topic-select" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Discussion Context
                </label>
                <select
                  id="topic-select"
                  value={topic}
                  disabled={status === 'submitting'}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border border-neutral-300 dark:border-neutral-700 text-[#111214] dark:text-neutral-100 text-sm focus:outline-none focus:border-[#111214] dark:focus:border-white disabled:opacity-60"
                >
                  <option value="Architecture & Systems">Architecture &amp; Systems Discussion</option>
                  <option value="Tatashi Market">Tatashi Market &amp; Cross-Border Commerce</option>
                  <option value="Lab & Experiments">Lab Experiments &amp; Hypotheses</option>
                  <option value="Field Notes & Writing">Field Notes &amp; Writing Feedback</option>
                  <option value="Technical Collaboration">Technical Collaboration / Sparring</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <label htmlFor="message-textarea" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                    Message *
                  </label>
                  {touched.message && !isMessageValid && (
                    <span id="message-error" className="text-xs text-amber-700 dark:text-amber-400">
                      At least 15 characters
                    </span>
                  )}
                </div>
                <textarea
                  id="message-textarea"
                  required
                  rows={5}
                  disabled={status === 'submitting'}
                  aria-invalid={touched.message && !isMessageValid}
                  aria-describedby={touched.message && !isMessageValid ? 'message-error' : undefined}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => handleBlur('message')}
                  placeholder="Describe your technical inquiry, proposal, or feedback..."
                  className={`w-full p-3.5 rounded-lg bg-[#F9F9F8] dark:bg-[#0E1014] border text-[#111214] dark:text-neutral-100 text-sm focus:outline-none resize-none disabled:opacity-60 ${
                    touched.message && !isMessageValid
                      ? 'border-amber-500/80 dark:border-amber-400/80'
                      : 'border-neutral-300 dark:border-neutral-700 focus:border-[#111214] dark:focus:border-white'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full min-h-[48px] px-6 py-3 rounded-lg bg-[#111214] text-white dark:bg-white dark:text-[#0B0C0E] font-medium text-sm flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-60 transition-colors"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Info Column */}
        <div className="lg:col-span-5 rounded-xl bg-[#F2F2EF] dark:bg-[#14161B] p-6 sm:p-7 space-y-6">
          <div className="space-y-3 pb-6 border-b border-neutral-200/80 dark:border-neutral-800">
            <div className="text-xs font-semibold text-neutral-500">
              Primary Direct Inbox
            </div>
            <a
              href={`mailto:${AUTHORITATIVE_CONTACT.email}`}
              className="font-mono-code text-sm font-medium text-[#111214] dark:text-neutral-100 hover:underline break-all block"
              onClick={() => analytics.trackOutboundSocialClick('email', `mailto:${AUTHORITATIVE_CONTACT.email}`)}
            >
              {AUTHORITATIVE_CONTACT.email}
            </a>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121418] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors inline-flex items-center gap-1.5 text-[#111214] dark:text-neutral-200"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
              <a
                href={`mailto:${AUTHORITATIVE_CONTACT.email}`}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121418] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors inline-flex items-center gap-1.5 text-[#111214] dark:text-neutral-200"
                onClick={() => analytics.trackOutboundSocialClick('email', `mailto:${AUTHORITATIVE_CONTACT.email}`)}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Compose Mail</span>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold text-neutral-500">
              Verified Public Channels
            </div>
            <ul className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 text-sm list-none p-0 m-0">
              <li>
                <a
                  href={AUTHORITATIVE_CONTACT.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.trackOutboundSocialClick('linkedin', AUTHORITATIVE_CONTACT.linkedin.url)}
                  className="py-2.5 text-[#111214] dark:text-neutral-200 hover:underline flex items-center justify-between"
                >
                  <span className="font-medium">LinkedIn</span>
                  <span className="text-xs text-neutral-500 inline-flex items-center gap-1">
                    David Innocent
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={AUTHORITATIVE_CONTACT.x.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.trackOutboundSocialClick('x', AUTHORITATIVE_CONTACT.x.url)}
                  className="py-2.5 text-[#111214] dark:text-neutral-200 hover:underline flex items-center justify-between"
                >
                  <span className="font-medium">X</span>
                  <span className="text-xs text-neutral-500 inline-flex items-center gap-1">
                    {AUTHORITATIVE_CONTACT.x.handle}
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={AUTHORITATIVE_CONTACT.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.trackOutboundSocialClick('github', AUTHORITATIVE_CONTACT.github.url)}
                  className="py-2.5 text-[#111214] dark:text-neutral-200 hover:underline flex items-center justify-between"
                >
                  <span className="font-medium">GitHub</span>
                  <span className="text-xs text-neutral-500 inline-flex items-center gap-1">
                    @eddiprince
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={AUTHORITATIVE_CONTACT.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.trackOutboundSocialClick('whatsapp', AUTHORITATIVE_CONTACT.whatsapp.url)}
                  className="py-2.5 text-[#111214] dark:text-neutral-200 hover:underline flex items-center justify-between"
                >
                  <span className="font-medium">WhatsApp</span>
                  <span className="text-xs text-neutral-500 inline-flex items-center gap-1">
                    {AUTHORITATIVE_CONTACT.whatsapp.display}
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
