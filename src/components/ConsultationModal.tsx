import React, { useEffect } from 'react';
import { X, MessageCircle, Phone, FileText, ArrowRight } from 'lucide-react';
import { PRACTICE_INFO } from '../data/elcivisData';
import { ElcivisLogo } from './ElcivisLogo';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToForm: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  onProceedToForm,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#183F43]/45 backdrop-blur-[2px]"
      />

      {/* Dialog panel */}
      <div className="relative z-10 w-full max-w-lg rounded-[24px] bg-[#FBF8F3] border border-[#183F43]/12 p-6 sm:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <ElcivisLogo className="w-9 h-9 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#3B7360]">
                ELCIVIS · {PRACTICE_INFO.cityRegion}
              </p>
              <h2
                id="consultation-modal-title"
                className="font-serif font-semibold text-2xl text-[#183F43] leading-snug"
              >
                Book a Consultation
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation dialog"
            className="w-10 h-10 rounded-xl border border-[#183F43]/12 text-[#183F43] hover:bg-[#F3EDE2] flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-[15px] leading-[1.65] text-[#3A5E62]">
          Choose the easiest way for your family to connect with Mrs. Elizabeth Elumelu’s practice for an initial assessment or learning support consultation.
        </p>

        <div className="mt-6 space-y-3">
          {/* Option 1: Direct WhatsApp */}
          <a
            href={PRACTICE_INFO.directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#2E6B57] hover:bg-[#245645] text-white transition-colors"
          >
            <span className="flex items-center gap-3.5">
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-left">
                <span className="block text-[15px] font-semibold">
                  Chat Directly on WhatsApp
                </span>
                <span className="block text-xs text-white/85">
                  Fastest response · {PRACTICE_INFO.phoneDisplay}
                </span>
              </span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          {/* Option 2: Complete Consultation Form */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedToForm();
            }}
            className="w-full flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#CF816A] hover:bg-[#BA6D56] text-white transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3.5">
              <FileText className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-left">
                <span className="block text-[15px] font-semibold">
                  Complete Consultation Inquiry Form
                </span>
                <span className="block text-xs text-white/90">
                  Share your child’s age and area of interest first
                </span>
              </span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {/* Option 3: Direct Phone Call */}
          <a
            href={`tel:${PRACTICE_INFO.phoneTel}`}
            className="w-full flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#F3EDE2] hover:bg-[#EAE1D2] border border-[#183F43]/10 text-[#183F43] transition-colors"
          >
            <span className="flex items-center gap-3.5">
              <Phone className="w-5 h-5 text-[#3B7360] shrink-0" aria-hidden="true" />
              <span className="text-left">
                <span className="block text-[15px] font-semibold tabular-nums">
                  Call {PRACTICE_INFO.phoneDisplay}
                </span>
                <span className="block text-xs text-[#3A5E62]">
                  {PRACTICE_INFO.address}
                </span>
              </span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
