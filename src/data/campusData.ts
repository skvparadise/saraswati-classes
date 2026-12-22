import type {
  BranchInfo,
  ClassLevelInfo,
  FacultyPlaceholder,
  GalleryItem,
  ResultSlotPlaceholder,
  StreamInfo,
  TestimonialPlaceholder,
} from '../types/campus';

export const CAMPUS_IMAGES = {
  heroCampus: '/src/assets/images/hero_smart_campus_1797947724357.jpg',
  smartClassroom: '/src/assets/images/smart_classroom_1797947725363.jpg',
  scienceLab: '/src/assets/images/science_laboratory_1797947724725.jpg',
  libraryArts: '/src/assets/images/library_arts_study_1797947726686.jpg',
  seminarHall: '/src/assets/images/campus_seminar_hall_1797947727981.jpg',
} as const;

export const INSTITUTE_META = {
  fullName: 'Saraswati Classes – Smart Digital Campus',
  shortName: 'Saraswati Classes',
  tagline: 'Smart Digital Campus',
  mainBranchLabel: 'Belaganj, Gaya, Bihar, India',
  otherBranchesLabel: 'Khizersarai and Chakand',
  creditAgency: 'SKv PARADISE – Hi-Tech Creative Agency',
  sampleNotice:
    'Public frontend preview: Official phone numbers, street addresses, faculty names, fee schedules, board results, and student testimonials are marked as sample placeholders pending final verification.',
} as const;

export const HERO_SUMMARY_STRIP = [
  { label: 'Classes Offered', value: '11th & 12th', detail: 'Higher secondary academic focus' },
  { label: 'Academic Streams', value: 'Arts & Science', detail: 'Structured board-aligned tracks' },
  { label: 'Campus Network', value: '3 Branches', detail: 'Belaganj · Khizersarai · Chakand' },
  { label: 'Admission Status', value: 'Enquiry Open', detail: 'Sample frontend enquiry desk' },
] as const;

export const WHY_CHOOSE_POINTS = [
  {
    index: '01',
    title: 'Smart Digital Classrooms',
    description:
      'Interactive visual teaching boards and structured digital lesson plans designed to make complex Science and Arts concepts clear during live classroom instruction.',
  },
  {
    index: '02',
    title: 'Dedicated Arts and Science Tracks',
    description:
      'Separate academic planning, reference materials, and assessment formats tailored specifically for Arts and Science students across Class 11th and 12th.',
  },
  {
    index: '03',
    title: 'Three-Branch Regional Access',
    description:
      'Consistent curriculum pacing anchored by the main branch in Belaganj, with connected branch campuses serving students in Khizersarai and Chakand.',
  },
  {
    index: '04',
    title: 'Concept-First Board Preparation',
    description:
      'Emphasis on clear foundational understanding in Class 11th followed by disciplined revision, writing practice, and model paper readiness in Class 12th.',
  },
  {
    index: '05',
    title: 'Structured Doubt Resolution',
    description:
      'Dedicated review slots and revision checkpoints helping students address subject difficulties early rather than waiting until exam season.',
  },
  {
    index: '06',
    title: 'Transparent Academic Communication',
    description:
      'Clear syllabus outlines and honest placeholder disclosures today, structured to support verified parent updates, digital notices, and results archives.',
  },
] as const;

export const BRANCHES: readonly BranchInfo[] = [
  {
    id: 'belaganj',
    name: 'Belaganj',
    role: 'Main Branch',
    town: 'Belaganj',
    region: 'Gaya, Bihar, India',
    addressPlaceholder: '[Exact Street Address — To Be Updated]',
    phonePlaceholder: '[Main Branch Phone — To Be Updated]',
    emailPlaceholder: '[Official Branch Email — To Be Updated]',
    hoursPlaceholder: '[Office Hours — To Be Announced]',
    streamsOffered: ['Science', 'Arts'],
    classesOffered: ['Class 11th', 'Class 12th'],
    highlights: [
      'Central academic coordination hub',
      'Smart digital classroom readiness',
      'Admission counselling & enquiry desk (Sample placeholder)',
    ],
    isMain: true,
  },
  {
    id: 'khizersarai',
    name: 'Khizersarai',
    role: 'Branch Campus',
    town: 'Khizersarai',
    region: 'Gaya, Bihar, India',
    addressPlaceholder: '[Exact Street Address — To Be Updated]',
    phonePlaceholder: '[Branch Phone — To Be Updated]',
    emailPlaceholder: '[Official Branch Email — To Be Updated]',
    hoursPlaceholder: '[Office Hours — To Be Announced]',
    streamsOffered: ['Science', 'Arts'],
    classesOffered: ['Class 11th', 'Class 12th'],
    highlights: [
      'Aligned syllabus with Belaganj Main Branch',
      'Dedicated classrooms for Arts and Science batches',
      'Local admission enquiry guidance (Sample placeholder)',
    ],
    isMain: false,
  },
  {
    id: 'chakand',
    name: 'Chakand',
    role: 'Branch Campus',
    town: 'Chakand',
    region: 'Gaya, Bihar, India',
    addressPlaceholder: '[Exact Street Address — To Be Updated]',
    phonePlaceholder: '[Branch Phone — To Be Updated]',
    emailPlaceholder: '[Official Branch Email — To Be Updated]',
    hoursPlaceholder: '[Office Hours — To Be Announced]',
    streamsOffered: ['Science', 'Arts'],
    classesOffered: ['Class 11th', 'Class 12th'],
    highlights: [
      'Aligned syllabus with Belaganj Main Branch',
      'Focused Class 11th & 12th batch environment',
      'Branch enquiry & registration desk (Sample placeholder)',
    ],
    isMain: false,
  },
] as const;

export const CLASS_LEVELS: Record<'class11' | 'class12', ClassLevelInfo> = {
  class11: {
    path: '/class-11',
    title: 'Class 11th',
    shortLabel: 'Foundation Year',
    headline: 'Building strong conceptual roots for higher secondary success.',
    overview:
      'Class 11th establishes the analytical base required for Class 12th board exams and future competitive or university pathways. Programs are offered across both Arts and Science streams with structured digital classroom support.',
    academicFocus: [
      'Smooth transition from Class 10th fundamentals to senior secondary depth',
      'Topic-by-topic concept teaching using visual digital classroom tools',
      'Regular note organization, writing clarity, and chapter revision',
      'Balanced pacing across core, elective, and language subjects',
    ],
    structurePoints: [
      {
        index: '01',
        title: 'Core Concept Modules',
        detail:
          'Foundational chapters taught sequentially so students master definitions, derivations, and analytical frameworks early in the session.',
      },
      {
        index: '02',
        title: 'Smart Classroom Visuals',
        detail:
          'Diagrams, timelines, maps, and structured board outlines displayed digitally to improve classroom comprehension and retention.',
      },
      {
        index: '03',
        title: 'Periodic Chapter Reviews',
        detail:
          'Scheduled revision checkpoints (sample academic calendar) help learners consolidate completed chapters and track readiness.',
      },
      {
        index: '04',
        title: 'Stream Orientation',
        detail:
          'Guidance helping Class 11th students understand subject combinations and long-term academic pathways in Science or Arts.',
      },
    ],
    schedulePlaceholder: 'Batch Timings: Morning & Afternoon Slots (Exact timings to be announced by branch office)',
    feePlaceholder: 'Fee Structure: To be officially published (Please submit an enquiry or visit the branch desk)',
    eligibilityPlaceholder: 'Eligibility: Students entering Class 11th after Class 10th (Board guidelines apply)',
  },
  class12: {
    path: '/class-12',
    title: 'Class 12th',
    shortLabel: 'Board Preparation Year',
    headline: 'Disciplined board mastery for Class 12th Arts and Science.',
    overview:
      'Class 12th focuses on completing the board syllabus accurately, sharpening written presentation, and reinforcing high-weightage concepts through structured practice and revision sessions across all three branches.',
    academicFocus: [
      'Complete syllabus coverage aligned with higher secondary board structure',
      'Structured answer-writing practice for descriptive and analytical papers',
      'Systematic revision cycles combining classroom teaching and digital summaries',
      'Exam temperament, time management, and doubt-clearing clinics',
    ],
    structurePoints: [
      {
        index: '01',
        title: 'Board-Aligned Curriculum Delivery',
        detail:
          'Every unit is paced to finish core teaching with ample buffer time for revision and sample paper practice.',
      },
      {
        index: '02',
        title: 'Objective & Subjective Practice',
        detail:
          'Balanced practice spanning multiple-choice precision, short analytical responses, and structured long-form answers.',
      },
      {
        index: '03',
        title: 'Guided Revision Cycles',
        detail:
          'Dedicated recap weeks revisiting challenging concepts across Science derivations, numericals, and Arts essay frameworks.',
      },
      {
        index: '04',
        title: 'Practical & Project Awareness',
        detail:
          'Academic orientation on board practical formats, record discipline, and subject project preparation standards.',
      },
    ],
    schedulePlaceholder: 'Batch Timings: Structured senior secondary batches (Exact schedule to be announced)',
    feePlaceholder: 'Fee Structure: To be officially published (Please confirm with your preferred branch office)',
    eligibilityPlaceholder: 'Eligibility: Students advancing to Class 12th in Science or Arts stream',
  },
};

export const STREAMS: Record<'science' | 'arts', StreamInfo> = {
  science: {
    key: 'science',
    path: '/science',
    title: 'Science Stream',
    headline: 'Clarity-driven learning in Physics, Chemistry, Mathematics, and Biology.',
    overview:
      'The Science stream at Saraswati Classes – Smart Digital Campus emphasizes visual comprehension, disciplined problem-solving, and structured board preparation across Class 11th and Class 12th. Official subject combination availability should be confirmed at each branch office.',
    heroImage: CAMPUS_IMAGES.scienceLab,
    heroImageAlt: 'Modern bright higher secondary science laboratory with glass beakers, microscope, and optical bench',
    subjects: [
      {
        name: 'Physics',
        category: 'Core',
        summary:
          'Mechanics, optics, electricity, magnetism, and modern physics concepts taught from first principles.',
        digitalFocus: 'Visual vector diagrams, ray-optics walkthroughs, and step-by-step numerical breakdowns.',
      },
      {
        name: 'Chemistry',
        category: 'Core',
        summary:
          'Physical, organic, and inorganic chemistry fundamentals with balanced attention to equations and reasoning.',
        digitalFocus: 'Structured reaction maps, periodic trend comparisons, and conceptual formula sheets.',
      },
      {
        name: 'Mathematics',
        category: 'Elective',
        summary:
          'Algebra, trigonometry, calculus, vectors, and coordinate geometry for logical and quantitative mastery.',
        digitalFocus: 'Stepwise proof walkthroughs and graph interpretation on interactive display panels.',
      },
      {
        name: 'Biology',
        category: 'Elective',
        summary:
          'Cell biology, genetics, plant and human physiology, and ecology aligned with senior secondary curriculum.',
        digitalFocus: 'Clear labelled anatomical diagrams and process-flow study charts.',
      },
      {
        name: 'Language Subjects (English / Hindi)',
        category: 'Language',
        summary:
          'Reading comprehension, grammar precision, literature analysis, and structured composition skills.',
        digitalFocus: 'Guided writing templates and vocabulary reinforcement summaries (confirm exact offerings).',
      },
    ],
    methodology: [
      {
        index: '01',
        title: 'First-Principles Explanations',
        detail: 'Formulas and scientific laws are introduced through clear physical intuition before problem drills.',
      },
      {
        index: '02',
        title: 'Guided Numerical Practice',
        detail: 'Regular graded problem sets help students build speed, unit accuracy, and stepwise presentation.',
      },
      {
        index: '03',
        title: 'Visual Concept Reinforcement',
        detail: 'Smart classroom visuals clarify abstract topics such as electromagnetic fields, molecular structure, and graphs.',
      },
      {
        index: '04',
        title: 'Revision & Mock Readiness',
        detail: 'Systematic unit summaries keep prior chapters fresh throughout Class 11th and Class 12th.',
      },
    ],
    pathways: [
      'Engineering & Technology entrance preparation foundation',
      'Medical & Life Sciences undergraduate pathways',
      'B.Sc., Pure Sciences, Data & Computer Applications',
      'Defence, Technical & Public Sector examinations',
    ],
    campusSupport: [
      'Structured classroom lectures at Belaganj, Khizersarai, and Chakand',
      'Digital concept presentation support',
      'Dedicated doubt-resolution sessions (schedule pending final publication)',
      'Branch-wise subject availability confirmed during admission counselling',
    ],
  },
  arts: {
    key: 'arts',
    path: '/arts',
    title: 'Arts Stream',
    headline: 'Structured humanities education built for analytical depth and clear writing.',
    overview:
      'The Arts (Humanities) stream equips Class 11th and Class 12th learners with historical perspective, civic awareness, geographical literacy, economic reasoning, and strong written expression. Exact elective subject combinations should be confirmed at your preferred branch.',
    heroImage: CAMPUS_IMAGES.libraryArts,
    heroImageAlt: 'Quiet sunlit academic library reading hall with oak bookshelves and wooden study tables',
    subjects: [
      {
        name: 'History',
        category: 'Core',
        summary:
          'Ancient, medieval, and modern history explored through verified timelines, primary themes, and cause-effect analysis.',
        digitalFocus: 'Interactive historical timelines and structured thematic comparison charts.',
      },
      {
        name: 'Political Science',
        category: 'Core',
        summary:
          'Constitutional principles, governance frameworks, political theory, and contemporary civic institutions.',
        digitalFocus: 'Clear institutional flow diagrams and concise structured revision notes.',
      },
      {
        name: 'Geography',
        category: 'Elective',
        summary:
          'Physical geography, human settlements, resources, and regional map-based analytical understanding.',
        digitalFocus: 'High-clarity map projection walkthroughs and climate/terrain visual aids.',
      },
      {
        name: 'Economics / Sociology / Psychology',
        category: 'Elective',
        summary:
          'Introductory social science electives (subject availability to be confirmed per branch office).',
        digitalFocus: 'Graphical data interpretation and real-world concept framing.',
      },
      {
        name: 'Language Subjects (English / Hindi)',
        category: 'Language',
        summary:
          'Literature appreciation, grammar fluency, précis writing, and structured essay composition.',
        digitalFocus: 'Model answer framing and clarity-focused writing feedback.',
      },
    ],
    methodology: [
      {
        index: '01',
        title: 'Structured Note Frameworks',
        detail: 'Complex chapters distilled into clear outlines, dates, definitions, and thematic arguments.',
      },
      {
        index: '02',
        title: 'Answer-Writing Craft',
        detail: 'Emphasis on logical introductions, organized points, map accuracy, and concise conclusions.',
      },
      {
        index: '03',
        title: 'Timeline & Map Visuals',
        detail: 'Smart digital classroom screens bring geographical patterns and historical sequences into clear view.',
      },
      {
        index: '04',
        title: 'Discussion & Critical Reading',
        detail: 'Encouraging thoughtful interpretation so students excel in descriptive board examinations.',
      },
    ],
    pathways: [
      'Bachelor of Arts (B.A.) Honours & Social Science degrees',
      'Civil Services & State Administrative Services foundation',
      'Law (CLAT), Journalism, Mass Communication & Education',
      'Teaching, Research, and Public Policy careers',
    ],
    campusSupport: [
      'Organized reading and revision support across all three branches',
      'Consistent syllabus pacing between Class 11th and 12th batches',
      'Dedicated writing practice and board pattern orientation',
      'Exact elective availability verified at branch enquiry desk',
    ],
  },
};

export const FACULTY_PLACEHOLDERS: readonly FacultyPlaceholder[] = [
  {
    id: 'fac-sci-phy',
    roleTitle: 'Senior Faculty — Physics (Sample Profile)',
    department: 'Science',
    subjectArea: 'Physics · Class 11th & 12th',
    initials: 'PH',
    qualificationPlaceholder: 'Qualification: [To Be Verified]',
    experiencePlaceholder: 'Teaching Experience: [To Be Verified]',
    branchScope: 'Belaganj / Regional Coordination',
    sampleNote: 'Official faculty name and biography pending approval.',
  },
  {
    id: 'fac-sci-che',
    roleTitle: 'Faculty — Chemistry (Sample Profile)',
    department: 'Science',
    subjectArea: 'Chemistry · Class 11th & 12th',
    initials: 'CH',
    qualificationPlaceholder: 'Qualification: [To Be Verified]',
    experiencePlaceholder: 'Teaching Experience: [To Be Verified]',
    branchScope: 'All Branches (Assignment Pending)',
    sampleNote: 'Official faculty name and biography pending approval.',
  },
  {
    id: 'fac-sci-mat',
    roleTitle: 'Faculty — Mathematics (Sample Profile)',
    department: 'Science',
    subjectArea: 'Mathematics · Class 11th & 12th',
    initials: 'MA',
    qualificationPlaceholder: 'Qualification: [To Be Verified]',
    experiencePlaceholder: 'Teaching Experience: [To Be Verified]',
    branchScope: 'All Branches (Assignment Pending)',
    sampleNote: 'Official faculty name and biography pending approval.',
  },
  {
    id: 'fac-sci-bio',
    roleTitle: 'Faculty — Biology (Sample Profile)',
    department: 'Science',
    subjectArea: 'Biology · Class 11th & 12th',
    initials: 'BI',
    qualificationPlaceholder: 'Qualification: [To Be Verified]',
    experiencePlaceholder: 'Teaching Experience: [To Be Verified]',
    branchScope: 'All Branches (Assignment Pending)',
    sampleNote: 'Official faculty name and biography pending approval.',
  },
  {
    id: 'fac-art-his',
    roleTitle: 'Faculty — History & Civics (Sample Profile)',
    department: 'Arts',
    subjectArea: 'History · Political Science',
    initials: 'HS',
    qualificationPlaceholder: 'Qualification: [To Be Verified]',
    experiencePlaceholder: 'Teaching Experience: [To Be Verified]',
    branchScope: 'All Branches (Assignment Pending)',
    sampleNote: 'Official faculty name and biography pending approval.',
  },
  {
    id: 'fac-art-geo',
    roleTitle: 'Faculty — Geography & Humanities (Sample Profile)',
    department: 'Arts',
    subjectArea: 'Geography · Electives',
    initials: 'GE',
    qualificationPlaceholder: 'Qualification: [To Be Verified]',
    experiencePlaceholder: 'Teaching Experience: [To Be Verified]',
    branchScope: 'All Branches (Assignment Pending)',
    sampleNote: 'Official faculty name and biography pending approval.',
  },
  {
    id: 'fac-lng-eng',
    roleTitle: 'Faculty — Languages (Sample Profile)',
    department: 'Languages',
    subjectArea: 'English & Hindi · Class 11th & 12th',
    initials: 'LN',
    qualificationPlaceholder: 'Qualification: [To Be Verified]',
    experiencePlaceholder: 'Teaching Experience: [To Be Verified]',
    branchScope: 'All Branches (Assignment Pending)',
    sampleNote: 'Official faculty name and biography pending approval.',
  },
  {
    id: 'fac-adm-crd',
    roleTitle: 'Academic Coordinator (Sample Profile)',
    department: 'Academic Coordination',
    subjectArea: 'Curriculum & Smart Digital Campus',
    initials: 'AC',
    qualificationPlaceholder: 'Qualification: [To Be Verified]',
    experiencePlaceholder: 'Teaching Experience: [To Be Verified]',
    branchScope: 'Belaganj (Main Branch)',
    sampleNote: 'Official coordinator name and credentials pending approval.',
  },
] as const;

export const RESULT_PLACEHOLDERS: readonly ResultSlotPlaceholder[] = [
  {
    id: 'res-sci-12',
    title: 'Class 12th Science Board Highlights',
    streamLabel: 'Science Stream',
    yearPlaceholder: 'Session [Year Pending]',
    statusLabel: 'Awaiting Verified Records',
    detail:
      'Verified board result summaries, subject-wise distinctions, and officially approved student photographs will be published in this slot.',
  },
  {
    id: 'res-art-12',
    title: 'Class 12th Arts Board Highlights',
    streamLabel: 'Arts Stream',
    yearPlaceholder: 'Session [Year Pending]',
    statusLabel: 'Awaiting Verified Records',
    detail:
      'Officially verified Arts stream achievers, pass statistics, and distinction records will appear here once approved by the institute.',
  },
  {
    id: 'res-top-hon',
    title: 'Institute Merit & Distinction Archive',
    streamLabel: 'All Branches',
    yearPlaceholder: 'Multi-Year Archive [Pending]',
    statusLabel: 'Placeholder Layout',
    detail:
      'A structured archive for Belaganj, Khizersarai, and Chakand toppers. No unverified marks or percentages are displayed in this preview.',
  },
] as const;

export const TESTIMONIAL_PLACEHOLDERS: readonly TestimonialPlaceholder[] = [
  {
    id: 'test-1',
    category: 'Student Review Placeholder',
    streamContext: 'Science Stream · Class 12th',
    branchContext: 'Belaganj (Main Branch)',
    message:
      'Reserved space for a verified student reflection describing classroom clarity, digital learning support, and board exam preparation. Authentic feedback will replace this placeholder.',
  },
  {
    id: 'test-2',
    category: 'Student Review Placeholder',
    streamContext: 'Arts Stream · Class 12th',
    branchContext: 'Khizersarai Branch',
    message:
      'Reserved space for an approved Arts stream student review covering notes, revision sessions, and faculty guidance. No fictional quotes are published here.',
  },
  {
    id: 'test-3',
    category: 'Parent Review Placeholder',
    streamContext: 'Parent Feedback · Class 11th',
    branchContext: 'Chakand Branch',
    message:
      'Reserved space for a verified parent testimonial sharing feedback on discipline, campus environment, and communication with teachers.',
  },
] as const;

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'gal-campus-exterior',
    title: 'Modern Campus Architectural Concept',
    category: 'campus',
    categoryLabel: 'Campus View',
    locationLabel: 'Representative Image (Sample)',
    caption:
      'Architectural visual representing the clean, bright, modern vision for Saraswati Classes – Smart Digital Campus. Actual campus photography will be uploaded after shoot.',
    imageSrc: CAMPUS_IMAGES.heroCampus,
    imageAlt: 'Modern white and deep navy educational institute campus building with morning sunlight and walkway',
    isRepresentative: true,
  },
  {
    id: 'gal-smart-classroom',
    title: 'Interactive Smart Digital Classroom',
    category: 'classrooms',
    categoryLabel: 'Smart Classrooms',
    locationLabel: 'Representative Image (Sample)',
    caption:
      'Concept preview showing digital interactive teaching panels, well-lit seating, and distraction-free study ergonomics.',
    imageSrc: CAMPUS_IMAGES.smartClassroom,
    imageAlt: 'Bright modern smart digital classroom with interactive display panel and oak student desks',
    isRepresentative: true,
  },
  {
    id: 'gal-science-lab',
    title: 'Science Demonstration & Laboratory Space',
    category: 'laboratories',
    categoryLabel: 'Laboratories',
    locationLabel: 'Representative Image (Sample)',
    caption:
      'Representative photograph highlighting structured lab benches and optical/chemistry demonstration environments for Science students.',
    imageSrc: CAMPUS_IMAGES.scienceLab,
    imageAlt: 'Clean science laboratory with polished black benches, glassware, microscope, and optical apparatus',
    isRepresentative: true,
  },
  {
    id: 'gal-library-hall',
    title: 'Humanities & Reference Reading Room',
    category: 'library',
    categoryLabel: 'Library & Study',
    locationLabel: 'Representative Image (Sample)',
    caption:
      'Calm, natural-light reading environment representing focused self-study spaces for Arts and Science reference work.',
    imageSrc: CAMPUS_IMAGES.libraryArts,
    imageAlt: 'Quiet sunlit library reading room with oak bookshelves and long wooden study tables',
    isRepresentative: true,
  },
  {
    id: 'gal-seminar-hall',
    title: 'Orientation & Academic Seminar Hall',
    category: 'campus',
    categoryLabel: 'Campus View',
    locationLabel: 'Representative Image (Sample)',
    caption:
      'Concept preview for student orientations, parent meetings, and board preparation workshops across the academic year.',
    imageSrc: CAMPUS_IMAGES.seminarHall,
    imageAlt: 'Contemporary academic seminar auditorium with tiered navy seating and oak acoustic paneling',
    isRepresentative: true,
  },
] as const;
