import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, RotateCcw } from 'lucide-react';
import type { ContactFormData, ValidationErrors } from '../../types/campus';
import {
  formatEnquiryReference,
  hasValidationErrors,
  validateContactForm,
} from '../../utils/validation';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_CONTACT: ContactFormData = {
  fullName: '',
  phone: '',
  email: '',
  branch: '',
  subject: '',
  message: '',
};

export function ContactEnquiryForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<ValidationErrors<ContactFormData>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormData, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorSummary, setErrorSummary] = useState('');
  const [referenceCode, setReferenceCode] = useState('');
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitState === 'success' && statusRef.current) {
      statusRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [submitState]);

  const updateField = <K extends keyof ContactFormData>(key: K, value: ContactFormData[K]) => {
    const next = { ...formData, [key]: value };
    setFormData(next);
    if (touched[key] || errors[key]) {
      const nextErrors = validateContactForm(next);
      setErrors((prev) => ({ ...prev, [key]: nextErrors[key] }));
    }
    if (errorSummary) {
      setErrorSummary('');
    }
  };

  const handleBlur = (key: keyof ContactFormData) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const nextErrors = validateContactForm(formData);
    setErrors((prev) => ({ ...prev, [key]: nextErrors[key] }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      branch: true,
      subject: true,
      message: true,
    });

    if (hasValidationErrors(validationErrors)) {
      setSubmitState('error');
      setErrorSummary('Please fix the highlighted fields before sending your message.');
      return;
    }

    setErrorSummary('');
    setSubmitState('submitting');

    window.setTimeout(() => {
      setReferenceCode(formatEnquiryReference('CNT'));
      setSubmitState('success');
    }, 600);
  };

  const handleReset = () => {
    setFormData(INITIAL_CONTACT);
    setErrors({});
    setTouched({});
    setErrorSummary('');
    setReferenceCode('');
    setSubmitState('idle');
  };

  if (submitState === 'success') {
    return (
      <div
        ref={statusRef}
        role="status"
        aria-live="polite"
        className="scroll-mt-24 rounded-xl border border-[#C5D0E2] bg-white p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#173B72]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-[#2459A6]">
              Message Validated (Frontend Demo)
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#172033]">
              Thank you for reaching out, {formData.fullName.trim()}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4C5A72]">
              Your enquiry for <strong className="font-semibold text-[#172033]">{formData.branch}</strong>{' '}
              passed frontend validation (Reference:{' '}
              <span className="font-mono font-medium text-[#173B72]">{referenceCode}</span>).
              No backend email or database delivery is active yet.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C5D0E2] px-5 py-2.5 text-sm font-semibold text-[#173B72] hover:bg-[#EFF3F9]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-xl border border-[#DCE3EE] bg-white p-6 sm:p-8"
      aria-label="Contact enquiry form"
    >
      <div className="mb-6">
        <h3 className="font-display text-xl font-bold text-[#172033]">Send an Enquiry</h3>
        <p className="mt-1.5 text-sm text-[#4C5A72]">
          Frontend validation preview — messages are not transmitted until backend integration
          is connected.
        </p>
      </div>

      {errorSummary && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{errorSummary}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cnt-name" className="mb-1.5 block text-sm font-medium text-[#172033]">
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="cnt-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={formData.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            onBlur={() => handleBlur('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'cnt-name-error' : undefined}
            placeholder="Your full name"
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] placeholder:text-[#8693AA] ${
              errors.fullName ? 'border-red-600' : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.fullName && (
            <p id="cnt-name-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cnt-phone" className="mb-1.5 block text-sm font-medium text-[#172033]">
            Mobile Number <span className="text-red-700">*</span>
          </label>
          <input
            id="cnt-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'cnt-phone-error' : undefined}
            placeholder="10-digit mobile number"
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] placeholder:text-[#8693AA] tabular-nums ${
              errors.phone ? 'border-red-600' : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.phone && (
            <p id="cnt-phone-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cnt-email" className="mb-1.5 block text-sm font-medium text-[#172033]">
            Email <span className="text-xs font-normal text-[#68768E]">(Optional)</span>
          </label>
          <input
            id="cnt-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'cnt-email-error' : undefined}
            placeholder="name@example.com"
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] placeholder:text-[#8693AA] ${
              errors.email ? 'border-red-600' : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.email && (
            <p id="cnt-email-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cnt-branch" className="mb-1.5 block text-sm font-medium text-[#172033]">
            Select Branch <span className="text-red-700">*</span>
          </label>
          <select
            id="cnt-branch"
            name="branch"
            value={formData.branch}
            onChange={(e) => updateField('branch', e.target.value as ContactFormData['branch'])}
            onBlur={() => handleBlur('branch')}
            aria-invalid={Boolean(errors.branch)}
            aria-describedby={errors.branch ? 'cnt-branch-error' : undefined}
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] ${
              errors.branch ? 'border-red-600' : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          >
            <option value="">Choose a branch</option>
            <option value="Belaganj (Main Branch)">Belaganj (Main Branch)</option>
            <option value="Khizersarai">Khizersarai</option>
            <option value="Chakand">Chakand</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
          {errors.branch && (
            <p id="cnt-branch-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.branch}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="cnt-subject" className="mb-1.5 block text-sm font-medium text-[#172033]">
            Subject <span className="text-red-700">*</span>
          </label>
          <input
            id="cnt-subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            onBlur={() => handleBlur('subject')}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'cnt-subject-error' : undefined}
            placeholder="e.g., Class 11th Science batch timings"
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] placeholder:text-[#8693AA] ${
              errors.subject ? 'border-red-600' : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.subject && (
            <p id="cnt-subject-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="cnt-message" className="text-sm font-medium text-[#172033]">
              Message <span className="text-red-700">*</span>
            </label>
            <span className="text-xs text-[#68768E] tabular-nums">
              {formData.message.length}/800
            </span>
          </div>
          <textarea
            id="cnt-message"
            name="message"
            rows={4}
            maxLength={820}
            value={formData.message}
            onChange={(e) => updateField('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'cnt-message-error' : undefined}
            placeholder="Write your message or question for the institute desk."
            className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-[#8693AA] ${
              errors.message ? 'border-red-600' : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.message && (
            <p id="cnt-message-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#EFF3F9] pt-5">
        <button
          type="button"
          onClick={handleReset}
          disabled={submitState === 'submitting'}
          className="min-h-[44px] rounded-md border border-[#C5D0E2] px-4 py-2 text-sm font-medium text-[#36445C] hover:bg-[#F7F9FC] disabled:opacity-50"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={submitState === 'submitting'}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#173B72] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2459A6] disabled:opacity-75 whitespace-nowrap"
        >
          {submitState === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Checking Message...
            </>
          ) : (
            'Send Enquiry Message'
          )}
        </button>
      </div>
    </form>
  );
}
