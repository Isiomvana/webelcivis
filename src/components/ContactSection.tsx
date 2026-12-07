import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Send,
  RotateCcw,
  Building2,
  Loader2,
} from 'lucide-react';
import {
  AREA_OF_INTEREST_OPTIONS,
  PRACTICE_INFO,
  buildInquiryMailtoUrl,
  buildInquiryWhatsAppUrl,
  type AreaOfInterest,
  type InquiryFormData,
} from '../data/elcivisData';
import { BLUEPRINT_LIMITS, submitConsultationInquiry } from '../firebase';

interface ContactSectionProps {
  prefilledTopic: AreaOfInterest;
  prefilledMessage: string;
  prefillVersion: number;
}

interface FormErrors {
  parentName?: string;
  phone?: string;
  childAge?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledTopic,
  prefilledMessage,
  prefillVersion,
}) => {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<InquiryFormData>({
    parentName: '',
    phone: '',
    childAge: '',
    areaOfInterest: prefilledTopic,
    message: prefilledMessage,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<InquiryFormData | null>(null);
  const [savedReferenceId, setSavedReferenceId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveWarning, setSaveWarning] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Sync pre-filled topic/message whenever triggered from Support Guide, Services, or Hero
  useEffect(() => {
    if (prefillVersion > 0) {
      setSubmittedData(null);
      setSavedReferenceId(null);
      setSaveWarning(null);
      setErrors({});
      setFormData((prev) => ({
        ...prev,
        areaOfInterest: prefilledTopic,
        message: prefilledMessage || prev.message,
      }));
      // Focus the first field after smooth scroll settles
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [prefilledTopic, prefilledMessage, prefillVersion]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PRACTICE_INFO.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard fallback not needed; tel link remains usable
    }
  };

  const validate = (data: InquiryFormData): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = data.parentName.trim();
    const trimmedPhone = data.phone.trim();
    const trimmedAge = data.childAge.trim();
    const trimmedMessage = data.message.trim();

    if (
      trimmedName.length < BLUEPRINT_LIMITS.parentNameMin ||
      trimmedName.length > BLUEPRINT_LIMITS.parentNameMax
    ) {
      nextErrors.parentName = `Please enter your name (${BLUEPRINT_LIMITS.parentNameMin}–${BLUEPRINT_LIMITS.parentNameMax} characters).`;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (
      !BLUEPRINT_LIMITS.phonePattern.test(trimmedPhone) ||
      digitsOnly.length < 10 ||
      digitsOnly.length > 15
    ) {
      nextErrors.phone =
        'Please enter a valid 10–15 digit phone or WhatsApp number (e.g., 08066845767).';
    }

    if (
      trimmedAge.length < BLUEPRINT_LIMITS.childAgeMin ||
      trimmedAge.length > BLUEPRINT_LIMITS.childAgeMax
    ) {
      nextErrors.childAge = 'Please share your child’s age (e.g., 5 years).';
    }

    if (trimmedMessage.length > BLUEPRINT_LIMITS.messageMax) {
      nextErrors.message = `Please keep your note under ${BLUEPRINT_LIMITS.messageMax} characters.`;
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length !== 0) {
      return;
    }

    setIsSubmitting(true);
    setSaveWarning(null);
    const snapshot = { ...formData };

    try {
      const refId = await submitConsultationInquiry(snapshot);
      setSavedReferenceId(refId);
      setSubmittedData(snapshot);
    } catch {
      // Still let the family complete via WhatsApp/Email if network or quota prevents cloud save
      setSavedReferenceId(null);
      setSaveWarning(
        'We could not record this request in our online inbox right now, so please tap WhatsApp or Email below to send it directly.'
      );
      setSubmittedData(snapshot);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSavedReferenceId(null);
    setSaveWarning(null);
    setErrors({});
    setFormData({
      parentName: '',
      phone: '',
      childAge: '',
      areaOfInterest: 'General Assessment',
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#183F43]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#9E4F39] tracking-[0.02em]">
            Contact &amp; Consultations
          </p>
          <h2 className="mt-2.5 font-serif font-semibold text-3xl sm:text-[38px] leading-[1.15] tracking-[-0.015em] text-[#183F43]">
            Begin a Calm, Confidential Conversation
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#3A5E62]">
            Whether you are exploring an initial developmental assessment or seeking ongoing IEP support in Ibadan, we are glad to listen and guide your next step.
          </p>
        </div>

        {/* Soft tinted card (#F3EDE2) two-column layout */}
        <div className="rounded-[24px] bg-[#F3EDE2] border border-[#183F43]/10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Direct Contact Details */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#183F43]/10">
              <div>
                <h3 className="font-serif font-semibold text-2xl text-[#183F43]">
                  Direct Contact Details
                </h3>
                <p className="mt-2 text-sm text-[#3A5E62] leading-relaxed">
                  Reach our Ibadan practice directly via WhatsApp, phone, or email for consultation scheduling.
                </p>

                <dl className="mt-7 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Building2
                      className="w-5 h-5 text-[#3B7360] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#3A5E62]">
                        Practice Name &amp; Registration
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#183F43]">
                        {PRACTICE_INFO.fullName}
                      </dd>
                      <dd className="text-xs text-[#3A5E62] mt-0.5 tabular-nums">
                        Registered Business Name: {PRACTICE_INFO.registration}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-5 h-5 text-[#3B7360] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#3A5E62]">Location</dt>
                      <dd className="mt-0.5 text-[#183F43] leading-relaxed">
                        {PRACTICE_INFO.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="w-5 h-5 text-[#3B7360] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#3A5E62]">
                        Phone / WhatsApp
                      </dt>
                      <dd className="mt-0.5 flex items-center gap-2.5 flex-wrap">
                        <a
                          href={`tel:${PRACTICE_INFO.phoneTel}`}
                          className="font-semibold text-[#183F43] hover:text-[#9E4F39] transition-colors tabular-nums"
                        >
                          {PRACTICE_INFO.phoneDisplay}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyPhone}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#3B7360] hover:text-[#183F43] transition-colors cursor-pointer"
                          aria-label="Copy phone number"
                        >
                          {copiedPhone ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="w-5 h-5 text-[#3B7360] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#3A5E62]">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${PRACTICE_INFO.email}`}
                          className="font-semibold text-[#183F43] hover:text-[#9E4F39] transition-colors break-all"
                        >
                          {PRACTICE_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Prominent WhatsApp CTA */}
              <div className="mt-9 pt-7 border-t border-[#183F43]/10">
                <a
                  href={PRACTICE_INFO.directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#2E6B57] hover:bg-[#245645] active:scale-[0.99] text-white text-[15px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
                <p className="mt-2.5 text-xs text-[#3A5E62] text-center">
                  Opens WhatsApp with a pre-filled inquiry to {PRACTICE_INFO.phoneDisplay}
                </p>
              </div>
            </div>

            {/* Right Column: Consultation Inquiry Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 bg-[#FBF8F3]/80">
              {submittedData ? (
                /* Warm Confirmation State with one-click WhatsApp & Email dispatch */
                <div
                  role="status"
                  aria-live="polite"
                  className="h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#6FA995]/20 text-[#2E6B57] flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#183F43]">
                      Thank you, {submittedData.parentName}. Your inquiry has been received.
                    </h3>
                    {savedReferenceId ? (
                      <p className="mt-2.5 text-[15px] leading-[1.68] text-[#3A5E62]">
                        Your consultation request is saved securely in our practice inbox (Reference:{' '}
                        <span className="font-semibold text-[#183F43] tabular-nums">
                          {savedReferenceId.slice(0, 8).toUpperCase()}
                        </span>
                        ). You can also send a quick copy via WhatsApp or Email below for an immediate reply.
                      </p>
                    ) : (
                      <p className="mt-2.5 text-[15px] leading-[1.68] text-[#3A5E62]">
                        Choose your preferred channel below to send these consultation details directly to Mrs. Elizabeth Elumelu’s team with one click.
                      </p>
                    )}

                    {saveWarning && (
                      <p className="mt-3 flex items-start gap-2 text-xs font-medium text-[#9E4F39]">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{saveWarning}</span>
                      </p>
                    )}

                    <div className="mt-6 pt-5 border-t border-[#183F43]/10 space-y-2 text-sm text-[#183F43]">
                      <p>
                        <span className="text-[#3A5E62]">Area of Interest:</span>{' '}
                        <strong className="font-semibold">
                          {submittedData.areaOfInterest}
                        </strong>
                      </p>
                      <p>
                        <span className="text-[#3A5E62]">Child’s Age:</span>{' '}
                        <strong className="font-semibold">{submittedData.childAge}</strong>
                      </p>
                      <p className="tabular-nums">
                        <span className="text-[#3A5E62]">Phone / WhatsApp:</span>{' '}
                        <strong className="font-semibold">{submittedData.phone}</strong>
                      </p>
                      {submittedData.message.trim() && (
                        <p className="pt-1">
                          <span className="text-[#3A5E62]">Notes:</span>{' '}
                          <span>{submittedData.message}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <a
                      href={buildInquiryWhatsAppUrl(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#CF816A] hover:bg-[#BA6D56] text-white text-[15px] font-semibold transition-colors"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>Send Details via WhatsApp</span>
                    </a>

                    <a
                      href={buildInquiryMailtoUrl(submittedData)}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl border-[1.5px] border-[#183F43] text-[#183F43] hover:bg-[#183F43] hover:text-[#FBF8F3] text-[15px] font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Send Details via Email</span>
                    </a>

                    <div className="pt-2 flex items-center justify-between text-xs text-[#3A5E62]">
                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="font-semibold text-[#183F43] hover:text-[#9E4F39] transition-colors cursor-pointer"
                      >
                        Edit details
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 font-medium hover:text-[#183F43] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Start new inquiry</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-serif font-semibold text-2xl text-[#183F43]">
                    Consultation Inquiry Form
                  </h3>
                  <p className="mt-1.5 text-sm text-[#3A5E62]">
                    Share a few details below to prepare your consultation request.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Parent/Guardian Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="parent-name"
                        className="block text-sm font-semibold text-[#183F43] mb-1.5"
                      >
                        Parent / Guardian Name <span className="text-[#9E4F39]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="parent-name"
                        name="parentName"
                        type="text"
                        autoComplete="name"
                        maxLength={BLUEPRINT_LIMITS.parentNameMax}
                        required
                        value={formData.parentName}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            parentName: e.target.value,
                          }));
                          if (errors.parentName) {
                            setErrors((prev) => ({ ...prev, parentName: undefined }));
                          }
                        }}
                        placeholder="e.g., Mrs. Adeola Ogunleye"
                        aria-invalid={Boolean(errors.parentName)}
                        aria-describedby={
                          errors.parentName ? 'parent-name-error' : undefined
                        }
                        className={`w-full px-4 py-3 rounded-2xl bg-[#FBF8F3] border text-[15px] text-[#183F43] placeholder:text-[#3A5E62]/55 transition-colors focus:outline-none focus:ring-2 focus:ring-[#6FA995]/50 ${
                          errors.parentName
                            ? 'border-[#9E4F39]'
                            : 'border-[#183F43]/15 focus:border-[#183F43]'
                        }`}
                      />
                      {errors.parentName && (
                        <p
                          id="parent-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E4F39]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.parentName}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone/WhatsApp Number */}
                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block text-sm font-semibold text-[#183F43] mb-1.5"
                      >
                        Phone / WhatsApp Number <span className="text-[#9E4F39]">*</span>
                      </label>
                      <input
                        id="phone-number"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={BLUEPRINT_LIMITS.phoneMax}
                        required
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="e.g., 0803 123 4567"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`w-full px-4 py-3 rounded-2xl bg-[#FBF8F3] border text-[15px] text-[#183F43] placeholder:text-[#3A5E62]/55 transition-colors focus:outline-none focus:ring-2 focus:ring-[#6FA995]/50 ${
                          errors.phone
                            ? 'border-[#9E4F39]'
                            : 'border-[#183F43]/15 focus:border-[#183F43]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E4F39]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Child's Age */}
                    <div>
                      <label
                        htmlFor="child-age"
                        className="block text-sm font-semibold text-[#183F43] mb-1.5"
                      >
                        Child’s Age <span className="text-[#9E4F39]">*</span>
                      </label>
                      <input
                        id="child-age"
                        name="childAge"
                        type="text"
                        maxLength={BLUEPRINT_LIMITS.childAgeMax}
                        required
                        value={formData.childAge}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, childAge: e.target.value }));
                          if (errors.childAge) {
                            setErrors((prev) => ({ ...prev, childAge: undefined }));
                          }
                        }}
                        placeholder="e.g., 6 years"
                        aria-invalid={Boolean(errors.childAge)}
                        aria-describedby={errors.childAge ? 'child-age-error' : undefined}
                        className={`w-full px-4 py-3 rounded-2xl bg-[#FBF8F3] border text-[15px] text-[#183F43] placeholder:text-[#3A5E62]/55 transition-colors focus:outline-none focus:ring-2 focus:ring-[#6FA995]/50 ${
                          errors.childAge
                            ? 'border-[#9E4F39]'
                            : 'border-[#183F43]/15 focus:border-[#183F43]'
                        }`}
                      />
                      {errors.childAge && (
                        <p
                          id="child-age-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E4F39]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.childAge}</span>
                        </p>
                      )}
                    </div>

                    {/* Area of Interest */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="area-of-interest"
                        className="block text-sm font-semibold text-[#183F43] mb-1.5"
                      >
                        Area of Interest
                      </label>
                      <select
                        id="area-of-interest"
                        name="areaOfInterest"
                        value={formData.areaOfInterest}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            areaOfInterest: e.target.value as AreaOfInterest,
                          }))
                        }
                        className="w-full px-4 py-3 rounded-2xl bg-[#FBF8F3] border border-[#183F43]/15 focus:border-[#183F43] text-[15px] text-[#183F43] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6FA995]/50"
                      >
                        {AREA_OF_INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="inquiry-message"
                        className="block text-sm font-semibold text-[#183F43] mb-1.5"
                      >
                        Brief Message <span className="font-normal text-[#3A5E62]">(Optional)</span>
                      </label>
                      <textarea
                        id="inquiry-message"
                        name="message"
                        rows={4}
                        maxLength={BLUEPRINT_LIMITS.messageMax}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder="Share any learning goals, communication needs, or preferred days for an initial consultation..."
                        className="w-full px-4 py-3 rounded-2xl bg-[#FBF8F3] border border-[#183F43]/15 focus:border-[#183F43] text-[15px] text-[#183F43] placeholder:text-[#3A5E62]/55 transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-[#6FA995]/50"
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E4F39]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#CF816A] hover:bg-[#BA6D56] disabled:opacity-65 active:scale-[0.99] text-white text-[15px] font-semibold transition-all duration-150 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                          <span>Saving Consultation Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Submit Consultation Request</span>
                        </>
                      )}
                    </button>
                    <p className="mt-2.5 text-xs text-[#3A5E62] text-center">
                      Saved securely to our practice inbox. All family inquiries remain strictly confidential.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
