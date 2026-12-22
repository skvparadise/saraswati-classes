import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, RotateCcw } from 'lucide-react';
import type { AdmissionFormData, ValidationErrors } from '../../types/campus';
import {
  formatEnquiryReference,
  hasValidationErrors,
  normalizeIndianPhone,
  validateAdmissionForm,
} from '../../utils/validation';

interface AdmissionEnquiryFormProps {
  defaultClass?: AdmissionFormData['classLevel'];
  defaultStream?: AdmissionFormData['stream'];
  defaultBranch?: AdmissionFormData['branch'];
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_DATA: AdmissionFormData = {
  studentName: '',
  parentName: '',
  phone: '',
  email: '',
  classLevel: '',
  stream: '',
  branch: '',
  message: '',
};

export function AdmissionEnquiryForm({
  defaultClass = '',
  defaultStream = '',
  defaultBranch = '',
}: AdmissionEnquiryFormProps) {
  const [formData, setFormData] = useState<AdmissionFormData>({
    ...INITIAL_DATA,
    classLevel: defaultClass,
    stream: defaultStream,
    branch: defaultBranch,
  });
  const [errors, setErrors] = useState<ValidationErrors<AdmissionFormData>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AdmissionFormData, boolean>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [referenceCode, setReferenceCode] = useState('');
  const [errorSummary, setErrorSummary] = useState('');
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitState === 'success' && statusRef.current) {
      statusRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [submitState]);

  const updateField = <K extends keyof AdmissionFormData>(
    key: K,
    value: AdmissionFormData[K],
  ) => {
    const next = { ...formData, [key]: value };
    setFormData(next);
    if (touched[key] || errors[key]) {
      const nextErrors = validateAdmissionForm(next);
      setErrors((prev) => ({ ...prev, [key]: nextErrors[key] }));
    }
    if (errorSummary) {
      setErrorSummary('');
    }
  };

  const handleBlur = (key: keyof AdmissionFormData) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const nextErrors = validateAdmissionForm(formData);
    setErrors((prev) => ({ ...prev, [key]: nextErrors[key] }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateAdmissionForm(formData);
    setErrors(validationErrors);
    setTouched({
      studentName: true,
      parentName: true,
      phone: true,
      email: true,
      classLevel: true,
      stream: true,
      branch: true,
      message: true,
    });

    if (hasValidationErrors(validationErrors)) {
      setSubmitState('error');
      setErrorSummary('Please review and correct the highlighted fields before submitting.');
      return;
    }

    setErrorSummary('');
    setSubmitState('submitting');

    window.setTimeout(() => {
      setReferenceCode(formatEnquiryReference('ADM'));
      setSubmitState('success');
    }, 650);
  };

  const handleReset = () => {
    setFormData({
      ...INITIAL_DATA,
      classLevel: defaultClass,
      stream: defaultStream,
      branch: defaultBranch,
    });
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
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[#173B72]"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold text-[#2459A6]">
              Frontend Enquiry Captured (Demo Mode)
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#172033]">
              Thank you, {formData.studentName.trim()}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4C5A72]">
              Your admission enquiry passed client-side validation. Because no backend
              database or messaging service is connected in this frontend phase, this
              submission is not stored on a server or sent to a branch office yet.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-y border-[#DCE3EE] py-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#68768E]">Demo Reference</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#173B72] tabular-nums">
              {referenceCode}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#68768E]">Preferred Branch</dt>
            <dd className="mt-0.5 font-semibold text-[#172033]">{formData.branch}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#68768E]">Class & Stream</dt>
            <dd className="mt-0.5 font-semibold text-[#172033]">
              {formData.classLevel} · {formData.stream}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#68768E]">Mobile Number</dt>
            <dd className="mt-0.5 font-mono font-medium text-[#172033] tabular-nums">
              {normalizeIndianPhone(formData.phone)}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C5D0E2] bg-white px-5 py-2.5 text-sm font-semibold text-[#173B72] hover:bg-[#EFF3F9]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-xl border border-[#DCE3EE] bg-white p-6 sm:p-8"
      aria-label="Admission enquiry form"
    >
      <div className="mb-6">
        <h3 className="font-display text-xl font-bold text-[#172033]">
          Admission Enquiry Form
        </h3>
        <p className="mt-1.5 text-sm text-[#4C5A72]">
          Fields marked with an asterisk (*) are required. No payment or online fee
          collection is performed on this page.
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
          <label
            htmlFor="adm-student-name"
            className="mb-1.5 block text-sm font-medium text-[#172033]"
          >
            Student Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="adm-student-name"
            name="studentName"
            type="text"
            autoComplete="name"
            value={formData.studentName}
            onChange={(e) => updateField('studentName', e.target.value)}
            onBlur={() => handleBlur('studentName')}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? 'adm-student-name-error' : undefined}
            placeholder="Enter student name"
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] placeholder:text-[#8693AA] ${
              errors.studentName
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.studentName && (
            <p id="adm-student-name-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.studentName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-parent-name"
            className="mb-1.5 block text-sm font-medium text-[#172033]"
          >
            Parent / Guardian Name <span className="text-xs font-normal text-[#68768E]">(Optional)</span>
          </label>
          <input
            id="adm-parent-name"
            name="parentName"
            type="text"
            value={formData.parentName}
            onChange={(e) => updateField('parentName', e.target.value)}
            onBlur={() => handleBlur('parentName')}
            aria-invalid={Boolean(errors.parentName)}
            aria-describedby={errors.parentName ? 'adm-parent-name-error' : undefined}
            placeholder="Enter parent or guardian name"
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] placeholder:text-[#8693AA] ${
              errors.parentName
                ? 'border-red-600'
                : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.parentName && (
            <p id="adm-parent-name-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.parentName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-phone"
            className="mb-1.5 block text-sm font-medium text-[#172033]"
          >
            Mobile Number (India) <span className="text-red-700">*</span>
          </label>
          <input
            id="adm-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'adm-phone-error' : undefined}
            placeholder="10-digit mobile number"
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] placeholder:text-[#8693AA] tabular-nums ${
              errors.phone
                ? 'border-red-600'
                : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.phone && (
            <p id="adm-phone-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-email"
            className="mb-1.5 block text-sm font-medium text-[#172033]"
          >
            Email Address <span className="text-xs font-normal text-[#68768E]">(Optional)</span>
          </label>
          <input
            id="adm-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'adm-email-error' : undefined}
            placeholder="name@example.com"
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] placeholder:text-[#8693AA] ${
              errors.email
                ? 'border-red-600'
                : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.email && (
            <p id="adm-email-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-class"
            className="mb-1.5 block text-sm font-medium text-[#172033]"
          >
            Class Level <span className="text-red-700">*</span>
          </label>
          <select
            id="adm-class"
            name="classLevel"
            value={formData.classLevel}
            onChange={(e) =>
              updateField('classLevel', e.target.value as AdmissionFormData['classLevel'])
            }
            onBlur={() => handleBlur('classLevel')}
            aria-invalid={Boolean(errors.classLevel)}
            aria-describedby={errors.classLevel ? 'adm-class-error' : undefined}
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] ${
              errors.classLevel
                ? 'border-red-600'
                : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          >
            <option value="">Select class</option>
            <option value="Class 11th">Class 11th</option>
            <option value="Class 12th">Class 12th</option>
          </select>
          {errors.classLevel && (
            <p id="adm-class-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.classLevel}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="adm-stream"
            className="mb-1.5 block text-sm font-medium text-[#172033]"
          >
            Preferred Stream <span className="text-red-700">*</span>
          </label>
          <select
            id="adm-stream"
            name="stream"
            value={formData.stream}
            onChange={(e) =>
              updateField('stream', e.target.value as AdmissionFormData['stream'])
            }
            onBlur={() => handleBlur('stream')}
            aria-invalid={Boolean(errors.stream)}
            aria-describedby={errors.stream ? 'adm-stream-error' : undefined}
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] ${
              errors.stream
                ? 'border-red-600'
                : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          >
            <option value="">Select stream</option>
            <option value="Science">Science</option>
            <option value="Arts">Arts</option>
          </select>
          {errors.stream && (
            <p id="adm-stream-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.stream}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="adm-branch"
            className="mb-1.5 block text-sm font-medium text-[#172033]"
          >
            Preferred Branch <span className="text-red-700">*</span>
          </label>
          <select
            id="adm-branch"
            name="branch"
            value={formData.branch}
            onChange={(e) =>
              updateField('branch', e.target.value as AdmissionFormData['branch'])
            }
            onBlur={() => handleBlur('branch')}
            aria-invalid={Boolean(errors.branch)}
            aria-describedby={errors.branch ? 'adm-branch-error' : undefined}
            className={`min-h-[44px] w-full rounded-md border bg-white px-3.5 text-sm text-[#172033] ${
              errors.branch
                ? 'border-red-600'
                : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          >
            <option value="">Select campus branch</option>
            <option value="Belaganj (Main Branch)">Belaganj (Main Branch)</option>
            <option value="Khizersarai">Khizersarai</option>
            <option value="Chakand">Chakand</option>
          </select>
          {errors.branch && (
            <p id="adm-branch-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.branch}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label htmlFor="adm-message" className="text-sm font-medium text-[#172033]">
              Questions or Batch Notes{' '}
              <span className="text-xs font-normal text-[#68768E]">(Optional)</span>
            </label>
            <span className="text-xs text-[#68768E] tabular-nums">
              {formData.message.length}/500
            </span>
          </div>
          <textarea
            id="adm-message"
            name="message"
            rows={4}
            maxLength={520}
            value={formData.message}
            onChange={(e) => updateField('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'adm-message-error' : undefined}
            placeholder="Share preferred timing, elective subject questions, or counselling requests."
            className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-[#8693AA] ${
              errors.message
                ? 'border-red-600'
                : 'border-[#C5D0E2] hover:border-[#2459A6]'
            }`}
          />
          {errors.message && (
            <p id="adm-message-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFF3F9] pt-5">
        <p className="text-xs text-[#68768E]">
          Client-side preview form — backend integration pending.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            disabled={submitState === 'submitting'}
            className="min-h-[44px] rounded-md border border-[#C5D0E2] px-4 py-2 text-sm font-medium text-[#36445C] hover:bg-[#F7F9FC] disabled:opacity-50"
          >
            Clear Form
          </button>
          <button
            type="submit"
            disabled={submitState === 'submitting'}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#173B72] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2459A6] disabled:cursor-not-allowed disabled:opacity-75 whitespace-nowrap"
          >
            {submitState === 'submitting' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Validating Enquiry...
              </>
            ) : (
              'Submit Admission Enquiry'
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
