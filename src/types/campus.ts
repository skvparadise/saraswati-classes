export type RoutePath =
  | '/'
  | '/about'
  | '/courses'
  | '/class-11'
  | '/class-12'
  | '/arts'
  | '/science'
  | '/faculty'
  | '/branches'
  | '/results'
  | '/gallery'
  | '/admission'
  | '/contact';

export type StreamKey = 'science' | 'arts';
export type BranchId = 'belaganj' | 'khizersarai' | 'chakand';
export type GalleryCategory = 'all' | 'classrooms' | 'laboratories' | 'library' | 'campus';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  pageTitle: string;
  description: string;
}

export interface BranchInfo {
  id: BranchId;
  name: string;
  role: 'Main Branch' | 'Branch Campus';
  town: string;
  region: string;
  addressPlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  hoursPlaceholder: string;
  streamsOffered: string[];
  classesOffered: string[];
  highlights: string[];
  isMain: boolean;
}

export interface SubjectItem {
  name: string;
  category: 'Core' | 'Elective' | 'Language';
  summary: string;
  digitalFocus: string;
}

export interface ClassLevelInfo {
  path: '/class-11' | '/class-12';
  title: string;
  shortLabel: string;
  headline: string;
  overview: string;
  academicFocus: string[];
  structurePoints: {
    index: string;
    title: string;
    detail: string;
  }[];
  schedulePlaceholder: string;
  feePlaceholder: string;
  eligibilityPlaceholder: string;
}

export interface StreamInfo {
  key: StreamKey;
  path: '/arts' | '/science';
  title: string;
  headline: string;
  overview: string;
  heroImage: string;
  heroImageAlt: string;
  subjects: SubjectItem[];
  methodology: {
    index: string;
    title: string;
    detail: string;
  }[];
  pathways: string[];
  campusSupport: string[];
}

export interface FacultyPlaceholder {
  id: string;
  roleTitle: string;
  department: 'Science' | 'Arts' | 'Languages' | 'Academic Coordination';
  subjectArea: string;
  initials: string;
  qualificationPlaceholder: string;
  experiencePlaceholder: string;
  branchScope: string;
  sampleNote: string;
}

export interface ResultSlotPlaceholder {
  id: string;
  title: string;
  streamLabel: string;
  yearPlaceholder: string;
  statusLabel: string;
  detail: string;
}

export interface TestimonialPlaceholder {
  id: string;
  category: 'Student Review Placeholder' | 'Parent Review Placeholder';
  streamContext: string;
  branchContext: string;
  message: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  locationLabel: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  isRepresentative: boolean;
}

export interface AdmissionFormData {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  classLevel: '' | 'Class 11th' | 'Class 12th';
  stream: '' | 'Science' | 'Arts';
  branch: '' | 'Belaganj (Main Branch)' | 'Khizersarai' | 'Chakand';
  message: string;
}

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  branch: '' | 'Belaganj (Main Branch)' | 'Khizersarai' | 'Chakand' | 'General Enquiry';
  subject: string;
  message: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;
