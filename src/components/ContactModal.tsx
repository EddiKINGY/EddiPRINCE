import React, { useState, useEffect } from 'react';
import {
  X,
  Copy,
  Check,
  Send,
  Github,
  Linkedin,
  AlertCircle,
  Loader2,
  RotateCcw,
  ExternalLink,
  Mail,
} from 'lucide-react';
import { XIcon, WhatsAppIcon } from './SocialIcons';
import { AUTHORITATIVE_CONTACT } from '../config/contact';
import { dispatchContactInquiry, analytics } from '../services';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tatashi Market');
  const [message, setMessage] = useState('');

  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'failure'>('idle');
  const [dispatchRef, setDispatchRef] = useState('');
  const [isPreviewFallback, setIsPreviewFallback] = useState(false);
  const [failureError, setFailureError] = useState('');

  const isValidEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = isValidEmail(email);
  const isMessageValid = message.trim().length >= 15;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(AUTHORITATIVE_CONTACT.email).catch(() => {});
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
        setIsPreviewFallback(Boolean(result.previewMode));
        setStatus('success');
      } else {
        setStatus('failure');
        setFailureError(result.error || 'Unable to deliver message right now.');
      }
    } catch {
      setStatus('failure');
      setFailureError('Unable to send message. Please use Email or WhatsApp directly.');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setTopic('Tatashi Market');
    setTouched({});
    setStatus('idle');
    setDispatchRef('');
    setIsPreviewFallback(false);
    setFailureError('');
  };

  const formattedBody = `Hello David,\n\nTopic: ${topic}\nFrom: ${name} (${email})\n\n${message}`;
  const mailtoFallback = `mailto:${AUTHORITATIVE_CONTACT.email}?subject=${encodeURIComponent(`[${topic}] from ${name}`)}&body=${encodeURIComponent(formattedBody)}`;
  const whatsappFallback = `${AUTHORITATIVE_CONTACT.whatsapp.url}?text=${encodeURIComponent(formattedBody)}`;

  const inputBase =
    'w-full min-h-[44px] px-3.5 py-2 text-base sm:text-sm bg-slate-50 dark:bg-[#090B0E] border rounded-lg transition-colors focus:outline-none disabled:opacity-60 text-slate-900 dark:text-slate-100 placeholder:text-slate-400';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#111419] border border-slate-200 dark:border-[#222933] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#222933] flex items-center justify-between bg-slate-50 dark:bg-[#161B22]">
          <div>
            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
              Direct Contact
            </span>
            <h2
              id="contact-modal-title"
              className="text-lg sm:text-xl font-display text-slate-900 dark:text-slate-50"
            >
              Message David Abbah Innocent
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          {/* Quick email copy block */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#161B22] border border-slate-200 dark:border-[#222933] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">Direct email</div>
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                {AUTHORITATIVE_CONTACT.email}
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[38px] px-3 py-1.5 text-xs font-medium flex items-center justify-center gap-1.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111419] rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-slate-200 w-full sm:w-auto shrink-0 cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-zinc-950 dark:text-zinc-50" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy address</span>
                </>
              )}
            </button>
          </div>

          {status === 'success' ? (
            <div
              role="status"
              aria-live="polite"
              className="p-6 text-center space-y-4 bg-slate-50 dark:bg-[#161B22] rounded-xl border border-slate-200 dark:border-[#222933]"
            >
              <div className="w-11 h-11 mx-auto rounded-full bg-zinc-950 dark:bg-zinc-50 flex items-center justify-center text-white dark:text-zinc-950">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <h3 className="font-display text-xl text-slate-900 dark:text-slate-50">
                  {isPreviewFallback ? 'Saved in Preview Mode' : 'Message Sent'}
                </h3>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Reference:{' '}
                  <span className="font-mono-code font-semibold text-slate-900 dark:text-slate-100">
                    {dispatchRef}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                {isPreviewFallback
                  ? 'Because the live mail endpoint is not attached in preview, your note was saved only in this browser. Send it directly below so David receives it immediately.'
                  : `Thank you, ${name}. Your inquiry under ${topic} has been received.`}
              </p>

              {isPreviewFallback && (
                <div className="flex flex-col sm:flex-row justify-center gap-2.5 pt-1">
                  <a
                    href={whatsappFallback}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] px-4 rounded-lg bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoFallback}
                    className="min-h-[40px] px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                </div>
              )}

              <div className="pt-3 flex items-center justify-center gap-3 border-t border-slate-200 dark:border-[#222933]">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[40px] px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send another</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[40px] px-4 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {status === 'failure' && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="p-3.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 space-y-2"
                >
                  <div className="flex items-center gap-1.5 font-semibold">
                    <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                    <span>Delivery failed</span>
                  </div>
                  <p>{failureError}</p>
                  <div className="pt-1 flex gap-2">
                    <a
                      href={mailtoFallback}
                      className="px-2.5 py-1 rounded bg-amber-800 text-white dark:bg-amber-200 dark:text-slate-950 font-medium text-xs"
                    >
                      Email directly
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="px-2.5 py-1 rounded border border-amber-400 dark:border-amber-700 font-medium text-xs cursor-pointer"
                    >
                      Retry
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <div className="flex justify-between items-baseline mb-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Your name *
                    </label>
                    {touched.name && !isNameValid && (
                      <span id="modal-name-error" className="text-[11px] text-amber-700 dark:text-amber-400">
                        Min 2 chars
                      </span>
                    )}
                  </div>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    disabled={status === 'submitting'}
                    aria-invalid={touched.name && !isNameValid}
                    aria-describedby={touched.name && !isNameValid ? 'modal-name-error' : undefined}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => handleBlur('name')}
                    placeholder="Your name"
                    className={`${inputBase} ${
                      touched.name && !isNameValid
                        ? 'border-amber-500/80 dark:border-amber-400/80'
                        : 'border-slate-300 dark:border-slate-700 focus:border-zinc-950 dark:focus:border-zinc-50'
                    }`}
                  />
                </div>

                <div>
                  <div className="flex justify-between items-baseline mb-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Your email *
                    </label>
                    {touched.email && !isEmailValid && (
                      <span id="modal-email-error" className="text-[11px] text-amber-700 dark:text-amber-400">
                        Valid email
                      </span>
                    )}
                  </div>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    disabled={status === 'submitting'}
                    aria-invalid={touched.email && !isEmailValid}
                    aria-describedby={touched.email && !isEmailValid ? 'modal-email-error' : undefined}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => handleBlur('email')}
                    placeholder="you@company.com"
                    className={`${inputBase} ${
                      touched.email && !isEmailValid
                        ? 'border-amber-500/80 dark:border-amber-400/80'
                        : 'border-slate-300 dark:border-slate-700 focus:border-zinc-950 dark:focus:border-zinc-50'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  disabled={status === 'submitting'}
                  onChange={(e) => setTopic(e.target.value)}
                  className={`${inputBase} border-slate-300 dark:border-slate-700 focus:border-zinc-950 dark:focus:border-zinc-50`}
                >
                  <option value="Tatashi Market">Tatashi Market Early Access</option>
                  <option value="Pricing & Reservations">Pricing &amp; Refundable Deposit</option>
                  <option value="Partnership">Partnership or Distribution</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Message *
                  </label>
                  {touched.message && !isMessageValid && (
                    <span id="modal-message-error" className="text-[11px] text-amber-700 dark:text-amber-400">
                      Min 15 chars
                    </span>
                  )}
                </div>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  disabled={status === 'submitting'}
                  aria-invalid={touched.message && !isMessageValid}
                  aria-describedby={touched.message && !isMessageValid ? 'modal-message-error' : undefined}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => handleBlur('message')}
                  placeholder="Ask about Tatashi Market, early-access reservations, or pricing..."
                  className={`w-full p-3 text-base sm:text-sm bg-slate-50 dark:bg-[#090B0E] border rounded-lg transition-colors focus:outline-none resize-none disabled:opacity-60 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 ${
                    touched.message && !isMessageValid
                      ? 'border-amber-500/80 dark:border-amber-400/80'
                      : 'border-slate-300 dark:border-slate-700 focus:border-zinc-950 dark:focus:border-zinc-50'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full min-h-[44px] px-4 py-2.5 bg-zinc-950 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed transition-colors font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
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

          {/* Direct Channels */}
          <div className="pt-4 border-t border-slate-200 dark:border-[#222933] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span>Direct channels</span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={AUTHORITATIVE_CONTACT.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of David Abbah Innocent (opens in new tab)"
                onClick={() => analytics.trackOutboundSocialClick('linkedin', AUTHORITATIVE_CONTACT.linkedin.url)}
                className="hover:text-zinc-950 dark:hover:text-zinc-50 flex items-center gap-1 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" aria-hidden="true" />
              </a>
              <a
                href={AUTHORITATIVE_CONTACT.x.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X profile @3dd1pr1nc3 (opens in new tab)"
                onClick={() => analytics.trackOutboundSocialClick('x', AUTHORITATIVE_CONTACT.x.url)}
                className="hover:text-zinc-950 dark:hover:text-zinc-50 flex items-center gap-1 transition-colors"
              >
                <XIcon className="w-3.5 h-3.5" />
                <span>X</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" aria-hidden="true" />
              </a>
              <a
                href={AUTHORITATIVE_CONTACT.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile @eddiprince (opens in new tab)"
                onClick={() => analytics.trackOutboundSocialClick('github', AUTHORITATIVE_CONTACT.github.url)}
                className="hover:text-zinc-950 dark:hover:text-zinc-50 flex items-center gap-1 transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" aria-hidden="true" />
              </a>
              <a
                href={AUTHORITATIVE_CONTACT.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp direct chat with David Abbah Innocent (opens in new tab)"
                onClick={() => analytics.trackOutboundSocialClick('whatsapp', AUTHORITATIVE_CONTACT.whatsapp.url)}
                className="hover:text-zinc-950 dark:hover:text-zinc-50 flex items-center gap-1 transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
