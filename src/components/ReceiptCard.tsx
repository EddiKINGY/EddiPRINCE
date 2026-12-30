import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Link2, Mail, Printer } from 'lucide-react';
import { EARLY_ACCESS_RESERVATION_NGN, formatNgn } from '../data/plans';
import { AUTHORITATIVE_CONTACT } from '../config/contact';
import { WhatsAppIcon } from './SocialIcons';

export type ReceiptKind = 'verified_paid' | 'waitlist' | 'preview_unpaid';

export interface ReceiptCardProps {
  kind: ReceiptKind;
  receiptNumber?: number;
  name: string;
  email: string;
  amountNgn?: number;
  reference?: string;
  referralCode: string;
  issuedAt?: string;
  previewNote?: string;
  isPreview?: boolean;
}

function formatReceiptNo(num?: number): string {
  if (!num || !Number.isFinite(num) || num < 1) return '#0001';
  return `#${String(Math.floor(num)).padStart(4, '0')}`;
}

function formatIssuedDate(iso?: string): string {
  const date = iso ? new Date(iso) : new Date();
  if (Number.isNaN(date.getTime())) return new Date().toISOString().slice(0, 10);
  try {
    return new Intl.DateTimeFormat('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 16).replace('T', ' ');
  }
}

export const ReceiptCard: React.FC<ReceiptCardProps> = ({
  kind,
  receiptNumber,
  name,
  email,
  amountNgn,
  reference,
  referralCode,
  issuedAt,
  previewNote,
  isPreview = false,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const formattedNo = formatReceiptNo(receiptNumber);
  const formattedDate = formatIssuedDate(issuedAt);
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://eddiprince.com';
  const shareUrl = `${origin}/coming-soon?ref=${encodeURIComponent(referralCode)}`;

  const stampLabel =
    kind === 'verified_paid'
      ? 'VERIFIED'
      : kind === 'preview_unpaid'
        ? 'PREVIEW · UNPAID'
        : isPreview
          ? 'PREVIEW · WAITLIST'
          : 'WAITLISTED';

  const amountLine =
    kind === 'verified_paid'
      ? `${formatNgn(amountNgn ?? EARLY_ACCESS_RESERVATION_NGN)} Credited at Launch`
      : kind === 'preview_unpaid'
        ? `${formatNgn(amountNgn ?? EARLY_ACCESS_RESERVATION_NGN)} Unpaid Preview`
        : `Free Waitlist (${formatNgn(0)})`;

  const handoffMessage =
    kind === 'verified_paid'
      ? `Tatashi Market Receipt ${formattedNo}\nName: ${name}\nEmail: ${email}\nStatus: Verified (${formatNgn(amountNgn ?? EARLY_ACCESS_RESERVATION_NGN)})\nRef: ${reference || 'N/A'}\nCode: ${referralCode}`
      : kind === 'preview_unpaid'
        ? `Tatashi Market Reservation ${formattedNo} (Preview)\nName: ${name}\nEmail: ${email}\nRef: ${reference || 'N/A'}\nCode: ${referralCode}`
        : `Tatashi Market Waitlist ${formattedNo}\nName: ${name}\nEmail: ${email}\nCode: ${referralCode}`;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(referralCode).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const handlePrint = () => {
    window.print();
  };

  const isInvertedStamp = kind === 'verified_paid';

  return (
    <motion.article
      initial={{ opacity: 0, y: -14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28, delay: 0.14 }}
      aria-label={`Receipt ${formattedNo}`}
      className="relative w-full max-w-md mx-auto text-left bg-white dark:bg-[#09090B] border-[3px] border-zinc-950 dark:border-zinc-50 text-zinc-950 dark:text-zinc-50 print:border-zinc-950 print:bg-white print:text-zinc-950"
    >
      {/* Top stub: Serial & Stamp */}
      <div className="px-6 pt-5 pb-4 flex items-center justify-between gap-4">
        <div>
          <p className="font-mono-code text-[10px] font-bold tracking-[0.22em] uppercase text-zinc-500 dark:text-zinc-400">
            TATASHI / 01
          </p>
          <p className="font-mono-code text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums leading-none mt-1">
            {formattedNo}
          </p>
        </div>

        <span
          className={`shrink-0 px-3 py-1.5 font-mono-code text-[10px] font-extrabold tracking-[0.14em] uppercase border-2 ${
            isInvertedStamp
              ? 'bg-zinc-950 text-white border-zinc-950 dark:bg-zinc-50 dark:text-zinc-950 dark:border-zinc-50'
              : 'bg-transparent text-zinc-950 border-zinc-950 border-dashed dark:text-zinc-50 dark:border-zinc-50'
          }`}
        >
          {stampLabel}
        </span>
      </div>

      {/* Perforated tear line with semicircular edge punch-notches */}
      <div className="relative h-5 flex items-center">
        <span
          aria-hidden="true"
          className="absolute -left-[3px] w-3.5 h-6 rounded-r-full bg-white dark:bg-[#09090B] border-y-[3px] border-r-[3px] border-zinc-950 dark:border-zinc-50 print:bg-white print:border-zinc-950"
        />
        <div className="w-full mx-4 border-t-2 border-dashed border-zinc-300 dark:border-zinc-700 print:border-zinc-400" />
        <span
          aria-hidden="true"
          className="absolute -right-[3px] w-3.5 h-6 rounded-l-full bg-white dark:bg-[#09090B] border-y-[3px] border-l-[3px] border-zinc-950 dark:border-zinc-50 print:bg-white print:border-zinc-950"
        />
      </div>

      {/* Ledger body */}
      <dl className="px-6 pt-3 pb-5 space-y-3 text-xs">
        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-2">
          <dt className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 shrink-0">
            Name
          </dt>
          <dd className="font-bold text-right break-words">{name}</dd>
        </div>

        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-2">
          <dt className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 shrink-0">
            Email
          </dt>
          <dd className="font-mono-code text-[11px] font-medium text-right break-all">{email}</dd>
        </div>

        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-2">
          <dt className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 shrink-0">
            Amount
          </dt>
          <dd className="font-bold text-right tabular-nums">{amountLine}</dd>
        </div>

        {reference && (
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-2">
            <dt className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 shrink-0">
              Reference
            </dt>
            <dd className="font-mono-code text-[11px] font-semibold text-right break-all">
              {reference}
            </dd>
          </div>
        )}

        <div className="flex items-baseline justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-2">
          <dt className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 shrink-0">
            Issued
          </dt>
          <dd className="font-mono-code text-[11px] text-zinc-600 dark:text-zinc-400 text-right tabular-nums">
            {formattedDate}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4 pt-1">
          <dt className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 shrink-0">
            Ref Code
          </dt>
          <dd className="inline-flex items-center gap-2">
            <span className="font-mono-code text-xs font-extrabold tracking-wider">
              {referralCode}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              aria-label="Copy referral code"
              className="print:hidden text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
            >
              {copiedCode ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </dd>
        </div>
      </dl>

      {/* Honest preview notice when live Paystack/D1 endpoints aren't active */}
      {(kind === 'preview_unpaid' || isPreview) && (
        <div className="mx-6 mb-4 px-3 py-2 border border-dashed border-zinc-400 dark:border-zinc-700 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 leading-snug">
          {previewNote ||
            (kind === 'preview_unpaid'
              ? 'Preview mode — no payment was charged. Live Paystack checkout activates once deployed with server keys.'
              : 'Saved locally in browser preview. Live email confirmation activates after deployment.')}
        </div>
      )}

      {/* Footer actions */}
      <div className="px-6 py-4 bg-zinc-50 dark:bg-[#111113] border-t-2 border-zinc-950 dark:border-zinc-50 space-y-2.5 print:hidden">
        <div className="grid grid-cols-2 gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleCopyLink}
            className="min-h-[40px] px-3 border-2 border-zinc-950 dark:border-zinc-50 text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-zinc-950 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 transition-colors"
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copiedLink ? 'Copied' : 'Share Link'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handlePrint}
            className="min-h-[40px] px-3 border-2 border-zinc-950 dark:border-zinc-50 text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-zinc-950 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-950 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Save / Print</span>
          </motion.button>
        </div>

        {(kind === 'preview_unpaid' || isPreview) && (
          <div className="grid grid-cols-2 gap-2">
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={`${AUTHORITATIVE_CONTACT.whatsapp.url}?text=${encodeURIComponent(handoffMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-3 bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </motion.a>
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={`mailto:${AUTHORITATIVE_CONTACT.email}?subject=${encodeURIComponent(
                `Tatashi Market Receipt ${formattedNo}`
              )}&body=${encodeURIComponent(handoffMessage)}`}
              className="min-h-[40px] px-3 bg-zinc-950 dark:bg-zinc-50 text-white dark:text-zinc-950 text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email Copy</span>
            </motion.a>
          </div>
        )}
      </div>

      {/* Subtle receipt footer imprint */}
      <div className="px-6 py-2.5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between font-mono-code text-[9px] uppercase tracking-[0.16em] text-zinc-400 dark:text-zinc-500">
        <span>EddiPRINCE</span>
        <span>eddiprince.com</span>
      </div>
    </motion.article>
  );
};
