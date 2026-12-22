import type {
  AdmissionFormData,
  ContactFormData,
  GalleryCategory,
  GalleryItem,
  ValidationErrors,
} from '../types/campus';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianPhone(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function validateAdmissionForm(data: AdmissionFormData): ValidationErrors<AdmissionFormData> {
  const errors: ValidationErrors<AdmissionFormData> = {};

  if (data.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name (at least 2 characters).';
  }

  if (data.parentName.trim().length > 0 && data.parentName.trim().length < 2) {
    errors.parentName = 'Parent or guardian name must be at least 2 characters.';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Please enter a 10-digit mobile number for admission callbacks.';
  } else if (!isValidIndianPhone(data.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }

  if (data.email.trim().length > 0 && !EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!data.classLevel) {
    errors.classLevel = 'Please select Class 11th or Class 12th.';
  }

  if (!data.stream) {
    errors.stream = 'Please select either Science or Arts stream.';
  }

  if (!data.branch) {
    errors.branch = 'Please choose your preferred campus branch.';
  }

  if (data.message.trim().length > 500) {
    errors.message = 'Notes must be 500 characters or fewer.';
  }

  return errors;
}

export function validateContactForm(data: ContactFormData): ValidationErrors<ContactFormData> {
  const errors: ValidationErrors<ContactFormData> = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Please enter a 10-digit mobile number.';
  } else if (!isValidIndianPhone(data.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }

  if (data.email.trim().length > 0 && !EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!data.branch) {
    errors.branch = 'Please select a branch or general enquiry.';
  }

  if (data.subject.trim().length < 3) {
    errors.subject = 'Please add a short enquiry subject (at least 3 characters).';
  }

  if (data.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters describing your enquiry.';
  } else if (data.message.trim().length > 800) {
    errors.message = 'Message must be 800 characters or fewer.';
  }

  return errors;
}

export function hasValidationErrors<T extends object>(errors: ValidationErrors<T>): boolean {
  return Object.keys(errors).length > 0;
}

export function filterGalleryItems(items: readonly GalleryItem[], category: GalleryCategory): GalleryItem[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function formatEnquiryReference(prefix: 'ADM' | 'CNT', seedDate: Date = new Date()): string {
  const year = seedDate.getFullYear();
  const month = String(seedDate.getMonth() + 1).padStart(2, '0');
  const day = String(seedDate.getDate()).padStart(2, '0');
  return `${prefix}-DEMO-${year}${month}${day}`;
}
