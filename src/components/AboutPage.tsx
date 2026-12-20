import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarClock,
  Globe,
  Info,
  MailCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';

interface AboutPageProps {
  onStartChat: () => void;
}

const PROBLEM_POINTS = [
  'University information is scattered across WhatsApp groups, emails, notice boards, and portals.',
  'Students miss important academic, fee, and exam deadlines.',
  'Staff answer the same routine questions every day.',
  'Student complaints are not consistently tracked.',
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '1',
    title: 'Share your details',
    description: 'Provide your basic student information once at the start of the conversation.',
  },
  {
    number: '2',
    title: 'Ask in plain language',
    description: 'Type any question about schedules, fees, notices, or campus policies naturally.',
  },
  {
    number: '3',
    title: 'The AI agent picks the right tool',
    description: 'The assistant selects the connected tool needed to look up data or take action.',
  },
  {
    number: '4',
    title: 'Get your answer, reminder or email',
    description: 'Receive clear replies, calendar reminders, advisor bookings, or email summaries.',
  },
];

const KEY_FEATURES = [
  {
    title: 'Student registration',
    description: 'Captures student details smoothly once per session to personalize every request.',
    Icon: UserPlus,
  },
  {
    title: 'University knowledge search',
    description: 'Finds policies, notices, schedules, and academic calendar dates on demand.',
    Icon: BookOpen,
  },
  {
    title: 'Calculator for fees and GPA',
    description: 'Assists with tuition fee balances, installment breakdowns, and GPA calculations.',
    Icon: Calculator,
  },
  {
    title: 'Calendar reminders',
    description: 'Adds exam dates, submission deadlines, and advisor appointments to Google Calendar.',
    Icon: CalendarClock,
  },
  {
    title: 'Email confirmations',
    description: 'Sends deadline summaries, booking confirmations, and ticket updates via Gmail.',
    Icon: MailCheck,
  },
  {
    title: 'Web search fallback',
    description: 'Searches the web when a general question goes beyond stored university documents.',
    Icon: Globe,
  },
];

const TECH_STACK = [
  'n8n',
  'Model Context Protocol (MCP)',
  'OpenAI',
  'Google Sheets',
  'Gmail',
  'Google Calendar',
  'Google AI Studio',
];

const ARCHITECTURE_STEPS = [
  { title: 'Website', subtitle: 'React Portal' },
  { title: 'n8n Chat Trigger', subtitle: 'Webhook Entry' },
  { title: 'AI Agent', subtitle: 'Intent & Reasoning' },
  { title: 'MCP Tools', subtitle: 'Connected Actions' },
  { title: 'Google Sheets / Gmail / Calendar', subtitle: 'Data & Services' },
];

const PROJECT_DETAILS = [
  { label: 'Developer', value: 'Eisha Tur Raazia (BS Computer Science)' },
  { label: 'Supervisor', value: 'Sir Imran Kazmi' },
  { label: 'Type', value: 'Course Project' },
  { label: 'Institution', value: 'Rawalpindi Women University' },
];

const FUTURE_WORK = [
  'WhatsApp alerts for instant deadline and notice notifications',
  'Secure university login for verified student accounts',
  'Connection to a real fee and timetable database',
  'Urdu language support and voice input',
];

export function AboutPage({ onStartChat }: AboutPageProps) {
  return (
    <main className="flex-1 bg-slate-50">
      {/* a) Hero Banner */}
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h1
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            About the Project
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            An AI assistant that brings timetables, fees, notices, reminders, advisor meetings and
            complaints into one simple chat.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:space-y-12 lg:px-8 lg:py-14">
        {/* b) The Problem & c) Our Solution */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900">The Problem</h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-600">
              {PROBLEM_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-500"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">Our Solution</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                A student simply chats in plain language from any device. Behind the scenes, an AI
                agent understands what the student needs and automatically finds the right answer or
                takes the requested action using connected university tools.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Timetable checks, fee lookups, policy searches, calendar reminders, advisor
                appointments, email summaries, and complaint tickets all live in one consistent,
                easy-to-use portal.
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={onStartChat}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-blue-950 shadow-sm transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                <span>Try the Chat Assistant</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </section>

        {/* d) How It Works (4 numbered horizontal steps, stacked on mobile) */}
        <section
          aria-labelledby="about-how-it-works"
          className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8"
        >
          <h2 id="about-how-it-works" className="font-display text-2xl font-bold text-slate-900">
            How It Works
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <div key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-900 font-display text-sm font-bold text-amber-300 tabular-nums">
                    {step.number}
                  </span>
                  {index < HOW_IT_WORKS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-slate-200 md:block"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* e) Key Features (6 small cards with icons) */}
        <section aria-labelledby="key-features-heading">
          <h2
            id="key-features-heading"
            className="font-display text-2xl font-bold tracking-tight text-slate-900"
          >
            Key Features
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {KEY_FEATURES.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 transition-shadow duration-200 hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-900">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* f) Technology Stack (row of rounded tags) */}
        <section
          aria-labelledby="tech-stack-heading"
          className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8"
        >
          <h2 id="tech-stack-heading" className="font-display text-2xl font-bold text-slate-900">
            Technology Stack
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900 ring-1 ring-blue-200/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* g) Architecture Visual Flow */}
        <section
          aria-labelledby="architecture-heading"
          className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8"
        >
          <h2 id="architecture-heading" className="font-display text-2xl font-bold text-slate-900">
            Architecture
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            End-to-end message flow from the student web interface to connected university tools.
          </p>

          <div
            className="mt-6 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-2"
            role="list"
            aria-label="System architecture flow"
          >
            {ARCHITECTURE_STEPS.map((node, index) => (
              <div
                key={node.title}
                className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row lg:gap-2"
                role="listitem"
              >
                <div
                  className={`flex w-full flex-col items-center justify-center rounded-xl px-4 py-4 text-center shadow-xs ring-1 ${
                    index === 2
                      ? 'bg-blue-900 text-white ring-blue-900'
                      : 'bg-slate-50 text-slate-900 ring-slate-200'
                  }`}
                >
                  <span
                    className={`font-display text-sm font-bold leading-snug ${
                      index === 2 ? 'text-white' : 'text-blue-900'
                    }`}
                  >
                    {node.title}
                  </span>
                  <span
                    className={`mt-1 text-xs ${
                      index === 2 ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    {node.subtitle}
                  </span>
                </div>

                {index < ARCHITECTURE_STEPS.length - 1 && (
                  <>
                    <ArrowDown
                      className="h-4 w-4 shrink-0 text-amber-600 lg:hidden"
                      aria-hidden="true"
                    />
                    <ArrowRight
                      className="hidden h-4 w-4 shrink-0 text-amber-600 lg:block"
                      aria-hidden="true"
                    />
                  </>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* h) Project Details & Developer (renamed from Project Team) */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-slate-900">Project Details</h2>
            <dl className="mt-5 divide-y divide-slate-100">
              {PROJECT_DETAILS.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="text-sm font-medium text-slate-500">{row.label}</dt>
                  <dd className="text-sm font-semibold text-slate-900 sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-blue-900 p-6 text-white shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <h2 className="font-display text-xl font-bold text-white">Developer</h2>
              <p className="mt-4 font-display text-2xl font-bold text-amber-300">
                Eisha Tur Raazia
              </p>
              <p className="mt-1 text-sm font-medium text-blue-100">BS Computer Science</p>
              <p className="mt-3 text-sm leading-relaxed text-blue-100">
                Rawalpindi Women University · Supervised by Sir Imran Kazmi
              </p>
            </div>
            <button
              type="button"
              onClick={onStartChat}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-blue-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-900"
            >
              <span>Open Chat Assistant</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* i) Future Work */}
        <section
          aria-labelledby="future-work-heading"
          className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8"
        >
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-amber-600" aria-hidden="true" />
            <h2 id="future-work-heading" className="font-display text-xl font-bold text-slate-900">
              Future Work
            </h2>
          </div>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FUTURE_WORK.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700 ring-1 ring-slate-200/70"
              >
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-900"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* j) Prototype Disclaimer Note */}
        <div className="flex items-center justify-center gap-2 pt-2 text-center text-xs text-slate-500">
          <Info className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <p>This prototype uses sample data for demonstration only.</p>
        </div>
      </div>
    </main>
  );
}
