import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 200);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-xs"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border border-[#0F0F0F]/20 bg-[#F8F8F6] p-6 shadow-2xl md:p-7"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact dialog"
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center border border-[#D8D8D2] bg-white text-[#0F0F0F] hover:border-[#0F0F0F] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-1.5 pr-8">
              <h3
                id="contact-modal-title"
                className="text-2xl font-bold tracking-[-0.03em] text-[#0F0F0F]"
              >
                Say hello
              </h3>
              <p className="text-sm text-[#4A4A4F]">
                Open to engineering roles, open-source collabs, or trading film picks.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="mt-5 flex w-full items-center justify-between border border-[#D8D8D2] bg-white px-4 py-3 text-left transition-colors hover:border-[#0F0F0F] cursor-pointer"
            >
              <span className="truncate font-mono-nums text-xs font-medium text-[#0F0F0F]">
                {PROFILE.email}
              </span>
              <span className="ml-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] shrink-0">
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#047857]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </span>
            </button>

            {submitted ? (
              <div className="mt-5 space-y-3 bg-[#D1FAE5]/60 p-5 text-center">
                <p className="text-sm font-semibold text-[#065F46]">
                  Note ready — thanks, {name}.
                </p>
                <p className="text-xs leading-relaxed text-[#4A4A4F]">
                  Since this portfolio runs in the browser, send directly using your mail app or the copied address above.
                </p>
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(message)}`}
                  className="inline-flex items-center gap-1.5 bg-[#0F0F0F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Open Mail App
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label htmlFor="contact-name" className="mb-1 block text-xs font-medium text-[#0F0F0F]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full border border-[#D8D8D2] bg-white px-3 py-2 text-sm text-[#0F0F0F] placeholder:text-[#A1A1AA] focus:border-[#0F0F0F] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1 block text-xs font-medium text-[#0F0F0F]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full border border-[#D8D8D2] bg-white px-3 py-2 text-sm text-[#0F0F0F] placeholder:text-[#A1A1AA] focus:border-[#0F0F0F] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-1 block text-xs font-medium text-[#0F0F0F]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Quick note about a role, project, or movie..."
                    className="w-full resize-none border border-[#D8D8D2] bg-white px-3 py-2 text-sm text-[#0F0F0F] placeholder:text-[#A1A1AA] focus:border-[#0F0F0F] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 bg-[#0F0F0F] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Note
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
