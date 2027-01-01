import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { VERIFIED_CONTACT, type ServiceId } from '../data/translations';
import {
  FIELD_LIMITS,
  submitQuoteRequest,
  validateQuoteForm,
  type QuoteFormData,
  type QuoteSubmissionResult,
  type QuoteValidationErrors,
} from '../services/quoteService';
import { CheckIcon, EnvelopeIcon, GlobeIcon, MapPinIcon, PhoneIcon } from './Icons';
import { TechnicalVisual } from './TechnicalVisual';

interface ContactSectionProps {
  preselectedService: ServiceId | '';
  prefilledDetails?: string;
  prefillVersion?: number;
}

const INITIAL_FORM: QuoteFormData = {
  fullName: '',
  companyName: '',
  phone: '',
  email: '',
  servicePillar: '',
  details: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  prefilledDetails = '',
  prefillVersion = 0,
}) => {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState<QuoteFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<QuoteSubmissionResult | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        servicePillar: preselectedService,
        details: prefilledDetails ? prefilledDetails : prev.details,
      }));
      setSubmission(null);
      setErrors((prev) => ({
        ...prev,
        servicePillar: undefined,
        details: prefilledDetails ? undefined : prev.details,
      }));
    }
  }, [preselectedService, prefilledDetails, prefillVersion]);

  const handleChange = (
    field: keyof QuoteFormData,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validateQuoteForm(formData, t.contact.validation);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const serviceTitle =
        formData.servicePillar === 'managed-it'
          ? t.managedIt.serviceDropdownLabel
          : (t.services.items.find((item) => item.id === formData.servicePillar)?.title ??
            formData.servicePillar);
      const result = await submitQuoteRequest(formData, serviceTitle, lang);
      setSubmission(result);
      setErrors({});
    } catch {
      setSubmitError(t.contact.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmission(null);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const inputBaseClass =
    'mt-1.5 block w-full border bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1B263B] placeholder:text-[#415A77]/60 transition-colors focus:border-[#1B263B] focus:bg-white';

  return (
    <section
      id="contact"
      className="scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#D91A2A]" aria-hidden="true" />
            <p className="font-heading text-xs tracking-[0.14em] text-[#D91A2A] uppercase">
              {t.contact.eyebrow}
            </p>
          </div>
          <h2 className="font-heading mt-3 text-2xl leading-tight text-[#1B263B] sm:text-3xl lg:text-4xl">
            {t.contact.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#415A77]">{t.contact.lead}</p>
        </div>

        {/* 2-Column Split: #1B263B Dark Info Card + #FFFFFF Validated Form Card */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Dark Contact Info Card */}
          <aside className="flex flex-col justify-between border border-[#1B263B] bg-[#1B263B] text-white lg:col-span-5">
            <div className="p-7 sm:p-9">
              <div className="border-b border-white/15 pb-5">
                <p className="font-heading text-xs tracking-[0.14em] text-[#D91A2A] uppercase">
                  {t.contact.infoTitle}
                </p>
                <h3 className="font-heading mt-2 text-xl text-white">{t.contact.infoSubtitle}</h3>
              </div>

              <dl className="mt-6 space-y-5">
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-[#152033]">
                    <MapPinIcon size={18} className="text-[#D91A2A]" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#F8FAFC]/65 uppercase">
                      {t.contact.labels.location}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {t.contact.values.location}
                    </dd>
                  </div>
                </div>

                {/* Phone / WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-[#152033]">
                    <PhoneIcon size={18} className="text-[#D91A2A]" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#F8FAFC]/65 uppercase">
                      {t.contact.labels.phone}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      <a
                        href={VERIFIED_CONTACT.phoneHref}
                        className="transition-colors hover:text-[#D91A2A]"
                      >
                        <span dir="ltr" className="inline-block">
                          {t.contact.values.phone}
                        </span>
                      </a>
                    </dd>
                  </div>
                </div>

                {/* Business Email */}
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-[#152033]">
                    <EnvelopeIcon size={18} className="text-[#D91A2A]" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#F8FAFC]/65 uppercase">
                      {t.contact.labels.email}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      <a
                        href={VERIFIED_CONTACT.emailHref}
                        className="transition-colors hover:text-[#D91A2A]"
                      >
                        <span dir="ltr" className="inline-block">
                          {t.contact.values.email}
                        </span>
                      </a>
                    </dd>
                  </div>
                </div>

                {/* Website */}
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-[#152033]">
                    <GlobeIcon size={18} className="text-[#D91A2A]" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#F8FAFC]/65 uppercase">
                      {t.contact.labels.website}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      <a
                        href={VERIFIED_CONTACT.websiteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[#D91A2A]"
                      >
                        <span dir="ltr" className="inline-block">
                          {t.contact.values.website}
                        </span>
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8">
                <a
                  href={VERIFIED_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading inline-flex w-full items-center justify-center border border-white/30 bg-[#152033] px-5 py-3 text-xs tracking-[0.07em] text-white uppercase transition-colors hover:border-[#D91A2A] hover:bg-[#D91A2A]"
                >
                  {t.contact.directWhatsappBtn}
                </a>
              </div>
            </div>

            {/* Subtle cool-toned B2B desk visual */}
            <TechnicalVisual
              kind="b2b-desk"
              src="/images/support-b2b-desk.jpg"
              alt={t.contact.supportDeskAlt}
              tag={t.contact.supportDeskTag}
              className="h-44 w-full border-t border-white/15"
            />
          </aside>

          {/* White Validated Quote Form Card */}
          <div className="border border-[#415A77]/20 bg-white p-7 sm:p-9 lg:col-span-7">
            <div className="border-b border-[#415A77]/15 pb-5">
              <h3 className="font-heading text-xl text-[#1B263B]">{t.contact.formTitle}</h3>
            </div>

            {submission ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 border border-[#415A77]/25 bg-[#F8FAFC] p-6 sm:p-8"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D91A2A]/35 bg-white">
                    <CheckIcon size={20} className="text-[#D91A2A]" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg text-[#1B263B]">
                      {t.contact.confirmation.title}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-[#415A77]">
                      {t.contact.confirmation.referenceLabel}:{' '}
                      <span dir="ltr" className="font-heading-en inline-block text-[#D91A2A]">
                        {submission.referenceId}
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#415A77]">
                  {t.contact.confirmation.body}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={submission.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading inline-flex items-center justify-center bg-[#D91A2A] px-6 py-3 text-xs tracking-[0.06em] text-white uppercase transition-colors hover:bg-[#b81523]"
                  >
                    {t.contact.confirmation.whatsappBtn}
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-heading inline-flex items-center justify-center border border-[#1B263B] bg-white px-6 py-3 text-xs tracking-[0.06em] text-[#1B263B] uppercase transition-colors hover:bg-[#1B263B] hover:text-white cursor-pointer"
                  >
                    {t.contact.confirmation.newRequestBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="quote-full-name"
                      className="block text-xs font-semibold text-[#1B263B]"
                    >
                      {t.contact.fields.fullName} <span className="text-[#D91A2A]">*</span>
                    </label>
                    <input
                      id="quote-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      maxLength={FIELD_LIMITS.fullName}
                      required
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder={t.contact.fields.fullNamePlaceholder}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      className={`${inputBaseClass} ${
                        errors.fullName ? 'border-[#D91A2A]' : 'border-[#415A77]/25'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-full-name" className="mt-1.5 text-xs text-[#D91A2A]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="quote-company-name"
                      className="block text-xs font-semibold text-[#1B263B]"
                    >
                      {t.contact.fields.companyName} <span className="text-[#D91A2A]">*</span>
                    </label>
                    <input
                      id="quote-company-name"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      maxLength={FIELD_LIMITS.companyName}
                      required
                      value={formData.companyName}
                      onChange={(e) => handleChange('companyName', e.target.value)}
                      placeholder={t.contact.fields.companyNamePlaceholder}
                      aria-invalid={Boolean(errors.companyName)}
                      aria-describedby={errors.companyName ? 'error-company-name' : undefined}
                      className={`${inputBaseClass} ${
                        errors.companyName ? 'border-[#D91A2A]' : 'border-[#415A77]/25'
                      }`}
                    />
                    {errors.companyName && (
                      <p id="error-company-name" className="mt-1.5 text-xs text-[#D91A2A]">
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Phone / WhatsApp */}
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-[#1B263B]"
                    >
                      {t.contact.fields.phone} <span className="text-[#D91A2A]">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      autoComplete="tel"
                      maxLength={FIELD_LIMITS.phone}
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder={t.contact.fields.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`${inputBaseClass} text-start ${
                        errors.phone ? 'border-[#D91A2A]' : 'border-[#415A77]/25'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs text-[#D91A2A]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Business Email */}
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-semibold text-[#1B263B]"
                    >
                      {t.contact.fields.email} <span className="text-[#D91A2A]">*</span>
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      maxLength={FIELD_LIMITS.email}
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder={t.contact.fields.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`${inputBaseClass} text-start ${
                        errors.email ? 'border-[#D91A2A]' : 'border-[#415A77]/25'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-[#D91A2A]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service Pillar Dropdown */}
                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-xs font-semibold text-[#1B263B]"
                  >
                    {t.contact.fields.servicePillar} <span className="text-[#D91A2A]">*</span>
                  </label>
                  <select
                    id="quote-service"
                    name="servicePillar"
                    required
                    value={formData.servicePillar}
                    onChange={(e) => handleChange('servicePillar', e.target.value as ServiceId | '')}
                    aria-invalid={Boolean(errors.servicePillar)}
                    aria-describedby={errors.servicePillar ? 'error-service' : undefined}
                    className={`${inputBaseClass} ${
                      errors.servicePillar ? 'border-[#D91A2A]' : 'border-[#415A77]/25'
                    }`}
                  >
                    <option value="">{t.contact.fields.servicePlaceholder}</option>
                    <option value="managed-it">{t.managedIt.serviceDropdownLabel}</option>
                    {t.services.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                  {errors.servicePillar && (
                    <p id="error-service" className="mt-1.5 text-xs text-[#D91A2A]">
                      {errors.servicePillar}
                    </p>
                  )}
                </div>

                {/* Project Details Textarea */}
                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-xs font-semibold text-[#1B263B]"
                  >
                    {t.contact.fields.details} <span className="text-[#D91A2A]">*</span>
                  </label>
                  <textarea
                    id="quote-details"
                    name="details"
                    rows={4}
                    maxLength={FIELD_LIMITS.details}
                    required
                    value={formData.details}
                    onChange={(e) => handleChange('details', e.target.value)}
                    placeholder={t.contact.fields.detailsPlaceholder}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'error-details' : undefined}
                    className={`${inputBaseClass} resize-y ${
                      errors.details ? 'border-[#D91A2A]' : 'border-[#415A77]/25'
                    }`}
                  />
                  {errors.details && (
                    <p id="error-details" className="mt-1.5 text-xs text-[#D91A2A]">
                      {errors.details}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                {submitError && (
                  <p
                    role="alert"
                    className="border border-[#D91A2A]/35 bg-[#D91A2A]/5 px-3.5 py-2.5 text-xs text-[#D91A2A]"
                  >
                    {submitError}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="font-heading inline-flex w-full items-center justify-center bg-[#D91A2A] px-6 py-3.5 text-xs tracking-[0.07em] text-white uppercase transition-colors hover:bg-[#b81523] disabled:opacity-65 cursor-pointer"
                  >
                    {submitting ? t.contact.submittingBtn : t.contact.submitBtn}
                  </button>
                </div>

                {/* Verified Compliance Note */}
                <p className="border-t border-[#415A77]/15 pt-4 text-xs leading-relaxed text-[#415A77]">
                  {t.contact.complianceNote}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

