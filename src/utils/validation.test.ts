import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeRoutePath, getRouteMeta, ROUTES } from './navigation';
import {
  isValidIndianPhone,
  normalizeIndianPhone,
  validateAdmissionForm,
  validateContactForm,
  hasValidationErrors,
  filterGalleryItems,
  formatEnquiryReference,
} from './validation';
import type { AdmissionFormData, ContactFormData, GalleryItem } from '../types/campus';

test('all 13 required institute pages exist in ROUTES', () => {
  const expectedPaths = [
    '/',
    '/about',
    '/courses',
    '/class-11',
    '/class-12',
    '/arts',
    '/science',
    '/faculty',
    '/branches',
    '/results',
    '/gallery',
    '/admission',
    '/contact',
  ];
  assert.equal(ROUTES.length, 13);
  for (const path of expectedPaths) {
    assert.ok(ROUTES.some((r) => r.path === path), `Missing route: ${path}`);
  }
});

test('normalizeRoutePath cleans trailing slashes and falls back unknown paths to /', () => {
  assert.equal(normalizeRoutePath('/science/'), '/science');
  assert.equal(normalizeRoutePath('/class-11'), '/class-11');
  assert.equal(normalizeRoutePath(''), '/');
  assert.equal(normalizeRoutePath('/non-existent-page'), '/');
  assert.equal(getRouteMeta('/branches').label, 'Branches');
});

test('Indian phone validation normalizes prefixes and rejects invalid numbers', () => {
  assert.equal(normalizeIndianPhone('+91 98765 43210'), '9876543210');
  assert.equal(normalizeIndianPhone('09876543210'), '9876543210');
  assert.equal(isValidIndianPhone('9876543210'), true);
  assert.equal(isValidIndianPhone('+91-7012345678'), true);
  assert.equal(isValidIndianPhone('1234567890'), false);
  assert.equal(isValidIndianPhone('98765'), false);
});

test('validateAdmissionForm rejects empty required fields and accepts valid input', () => {
  const empty: AdmissionFormData = {
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    classLevel: '',
    stream: '',
    branch: '',
    message: '',
  };
  const emptyErrors = validateAdmissionForm(empty);
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.studentName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.classLevel);
  assert.ok(emptyErrors.stream);
  assert.ok(emptyErrors.branch);

  const valid: AdmissionFormData = {
    studentName: 'Sample Student',
    parentName: 'Sample Guardian',
    phone: '9876543210',
    email: 'sample@example.com',
    classLevel: 'Class 12th',
    stream: 'Science',
    branch: 'Belaganj (Main Branch)',
    message: 'Interested in morning batch timings.',
  };
  assert.equal(hasValidationErrors(validateAdmissionForm(valid)), false);

  const badEmail = validateAdmissionForm({ ...valid, email: 'invalid-email' });
  assert.ok(badEmail.email);
});

test('validateContactForm validates message length and branch selection', () => {
  const invalid: ContactFormData = {
    fullName: 'A',
    phone: '555',
    email: 'bad',
    branch: '',
    subject: 'Hi',
    message: 'Short',
  };
  const errs = validateContactForm(invalid);
  assert.ok(errs.fullName);
  assert.ok(errs.phone);
  assert.ok(errs.email);
  assert.ok(errs.branch);
  assert.ok(errs.subject);
  assert.ok(errs.message);

  const valid: ContactFormData = {
    fullName: 'Sample Visitor',
    phone: '+91 8877665544',
    email: '',
    branch: 'Khizersarai',
    subject: 'Batch Enquiry',
    message: 'Would like to know when official branch contact details will be published.',
  };
  assert.equal(hasValidationErrors(validateContactForm(valid)), false);
});

test('filterGalleryItems returns matching categories and full list for all', () => {
  const sampleItems: GalleryItem[] = [
    {
      id: '1',
      title: 'Classroom',
      category: 'classrooms',
      categoryLabel: 'Classrooms',
      locationLabel: 'Sample',
      caption: 'Sample',
      imageSrc: '/a.jpg',
      imageAlt: 'A',
      isRepresentative: true,
    },
    {
      id: '2',
      title: 'Lab',
      category: 'laboratories',
      categoryLabel: 'Laboratories',
      locationLabel: 'Sample',
      caption: 'Sample',
      imageSrc: '/b.jpg',
      imageAlt: 'B',
      isRepresentative: true,
    },
  ];
  assert.equal(filterGalleryItems(sampleItems, 'all').length, 2);
  assert.equal(filterGalleryItems(sampleItems, 'classrooms').length, 1);
  assert.equal(filterGalleryItems(sampleItems, 'library').length, 0);
});

test('formatEnquiryReference produces deterministic demo reference codes', () => {
  const date = new Date(2026, 11, 22);
  assert.equal(formatEnquiryReference('ADM', date), 'ADM-DEMO-20261222');
  assert.equal(formatEnquiryReference('CNT', date), 'CNT-DEMO-20261222');
});
