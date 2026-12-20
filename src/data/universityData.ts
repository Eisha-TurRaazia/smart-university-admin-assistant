export type PageRoute = 'services' | 'chat' | 'about';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon:
    | 'calendar-days'
    | 'receipt'
    | 'megaphone'
    | 'bell-ring'
    | 'user-round-check'
    | 'message-square-warning'
    | 'mail'
    | 'book-open';
}

export interface NoticeItem {
  id: string;
  date: string;
  department: string;
  title: string;
  summary: string;
  prompt: string;
}

export interface DeadlineItem {
  id: string;
  dueDate: string;
  monthLabel: string;
  dayLabel: string;
  category: string;
  title: string;
  detail: string;
  prompt: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface TechItem {
  name: string;
  category: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_university_campus_1797759700965.jpg';
export const ASSISTANT_AVATAR_URL = '/src/assets/images/assistant_university_avatar_1797759698107.jpg';

export const WELCOME_MESSAGE =
  "Hello! I'm the Smart University Admin Assistant. To begin, please share your Roll No, Name, Program, Semester, Section, Phone and Email.";

export const SERVICES: ServiceItem[] = [
  {
    id: 'timetable',
    title: 'Timetable',
    description: 'View your daily class schedule, room numbers, and lecture timings.',
    prompt: 'Show my timetable for tomorrow',
    icon: 'calendar-days',
  },
  {
    id: 'fee-status',
    title: 'Fee Status',
    description: 'Check paid or unpaid semester fees, voucher details, and due dates.',
    prompt: 'What is my fee status and due date?',
    icon: 'receipt',
  },
  {
    id: 'notices',
    title: 'Notices',
    description: 'Search official university announcements, circulars, and exam alerts.',
    prompt: 'Show me the latest university notices',
    icon: 'megaphone',
  },
  {
    id: 'reminders',
    title: 'Reminders',
    description: 'Add personalized exam, assignment, and registration reminders.',
    prompt: 'I want to add a reminder for an exam',
    icon: 'bell-ring',
  },
  {
    id: 'advisor-booking',
    title: 'Advisor Booking',
    description: 'Schedule a one-on-one meeting with your academic advisor.',
    prompt: 'I want to book an appointment with my advisor',
    icon: 'user-round-check',
  },
  {
    id: 'complaints',
    title: 'Complaints',
    description: 'Report a campus or academic issue and receive a tracking ticket.',
    prompt: 'I want to report a problem',
    icon: 'message-square-warning',
  },
  {
    id: 'email-summary',
    title: 'Email Summary',
    description: 'Receive a neat summary of your upcoming deadlines in your inbox.',
    prompt: 'Please email me a summary of my upcoming deadlines',
    icon: 'mail',
  },
  {
    id: 'university-info',
    title: 'University Information',
    description: 'Look up attendance rules, grading policies, and the academic calendar.',
    prompt: 'Tell me about university policies and the academic calendar',
    icon: 'book-open',
  },
];

export const QUICK_REPLIES: string[] = [
  "Today's timetable",
  'My fee status',
  'Book advisor',
  'Report a problem',
];

export const RECENT_NOTICES: NoticeItem[] = [
  {
    id: 'notice-1',
    date: 'Dec 18, 2026',
    department: 'Examination Office',
    title: 'Final Examination Date Sheet Published for Fall 2026',
    summary:
      'Room allocations and reporting times are now live. Students must carry their university ID card to every exam hall.',
    prompt: 'Show me the latest notices about the Fall 2026 final examination date sheet',
  },
  {
    id: 'notice-2',
    date: 'Dec 15, 2026',
    department: 'Accounts & Finance',
    title: 'Fee Voucher Installment Window Extended',
    summary:
      'Students requesting the second installment plan may clear their remaining balance without a late surcharge until the revised deadline.',
    prompt: 'Show me the notice about the fee voucher installment extension',
  },
  {
    id: 'notice-3',
    date: 'Dec 12, 2026',
    department: 'Central Library',
    title: 'Extended Library Study Hours During Exam Weeks',
    summary:
      'Reading rooms on floors 2 and 3 will remain open until 10:00 PM on weekdays and 6:00 PM on Saturdays through January 15.',
    prompt: 'Show me the latest university notices',
  },
  {
    id: 'notice-4',
    date: 'Dec 09, 2026',
    department: 'Student Affairs',
    title: 'Spring 2027 Course Advising Appointments Open',
    summary:
      'Book a 15-minute slot with your faculty advisor early to finalize electives and resolve timetable clashes before registration.',
    prompt: 'I want to book an appointment with my advisor',
  },
];

export const UPCOMING_DEADLINES: DeadlineItem[] = [
  {
    id: 'deadline-1',
    dueDate: 'Dec 24, 2026',
    monthLabel: 'DEC',
    dayLabel: '24',
    category: 'Finance',
    title: 'Fall 2026 Tuition Fee Clearance',
    detail: 'Submit paid voucher copy or confirm online transfer before 4:00 PM.',
    prompt: 'What is my fee status and due date?',
  },
  {
    id: 'deadline-2',
    dueDate: 'Dec 28, 2026',
    monthLabel: 'DEC',
    dayLabel: '28',
    category: 'Academic',
    title: 'Smart University Admin Assistant Mid-Report Upload',
    detail: 'Upload PDF documentation to the department submission portal.',
    prompt:
      'I want to add a reminder for the Smart University Admin Assistant mid-report deadline on Dec 28',
  },
  {
    id: 'deadline-3',
    dueDate: 'Jan 04, 2027',
    monthLabel: 'JAN',
    dayLabel: '04',
    category: 'Examinations',
    title: 'Admit Card Verification & Printout',
    detail: 'Verify registered courses and resolve any attendance shortage holds.',
    prompt: 'Tell me about university policies for exam admit cards and attendance',
  },
  {
    id: 'deadline-4',
    dueDate: 'Jan 12, 2027',
    monthLabel: 'JAN',
    dayLabel: '12',
    category: 'Registration',
    title: 'Spring 2027 Pre-Registration Closes',
    detail: 'Complete course selection after meeting your assigned academic advisor.',
    prompt: 'Please email me a summary of my upcoming deadlines',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Share your details',
    description:
      'Enter your Roll No, name, program, semester, section, phone, and email once when the chat begins.',
  },
  {
    number: '02',
    title: 'Ask anything',
    description:
      'Select a campus service card or type your question in plain language to reach timetables, fees, or policies.',
  },
  {
    number: '03',
    title: 'Get answers and reminders',
    description:
      'Receive immediate responses, calendar reminders, advisor bookings, complaint tickets, or email summaries.',
  },
];

export const TECHNOLOGIES: TechItem[] = [
  {
    name: 'n8n',
    category: 'Workflow Automation',
    description:
      'Orchestrates incoming chat requests, routes student intent to specialized workflows, and returns formatted replies.',
  },
  {
    name: 'Model Context Protocol',
    category: 'Tool Integration',
    description:
      'Standardizes secure communication between the conversational assistant and connected university data sources.',
  },
  {
    name: 'Google Sheets',
    category: 'Structured Records',
    description:
      'Stores timetables, fee status records, university notices, and logged student support tickets in real time.',
  },
  {
    name: 'Gmail',
    category: 'Email Notifications',
    description:
      'Delivers deadline summaries, booking confirmations, and complaint ticket updates straight to student inboxes.',
  },
  {
    name: 'Google Calendar',
    category: 'Scheduling & Reminders',
    description:
      'Creates exam alerts, project deadline reminders, and academic advisor meeting slots automatically.',
  },
  {
    name: 'Google AI Studio',
    category: 'Interface & Engineering',
    description:
      'Provides the development environment used to design, refine, and deploy this responsive web application.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Eisha Tur Raazia',
    role: 'BS Computer Science',
    focus: '',
  },
];
