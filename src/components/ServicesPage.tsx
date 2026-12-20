import { useState } from 'react';
import {
  ArrowRight,
  BellRing,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Mail,
  Megaphone,
  MessageSquareWarning,
  Receipt,
  UserRoundCheck,
} from 'lucide-react';
import {
  HERO_IMAGE_URL,
  HOW_IT_WORKS_STEPS,
  RECENT_NOTICES,
  SERVICES,
  UPCOMING_DEADLINES,
  type ServiceItem,
} from '../data/universityData';

interface ServicesPageProps {
  onStartChat: () => void;
  onSelectPrompt: (prompt: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-blue-900 transition-colors duration-200 group-hover:text-white';
  switch (name) {
    case 'calendar-days':
      return <CalendarDays className={iconClass} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={iconClass} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={iconClass} aria-hidden="true" />;
    case 'bell-ring':
      return <BellRing className={iconClass} aria-hidden="true" />;
    case 'user-round-check':
      return <UserRoundCheck className={iconClass} aria-hidden="true" />;
    case 'message-square-warning':
      return <MessageSquareWarning className={iconClass} aria-hidden="true" />;
    case 'mail':
      return <Mail className={iconClass} aria-hidden="true" />;
    case 'book-open':
      return <BookOpen className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesPage({ onStartChat, onSelectPrompt }: ServicesPageProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <main className="flex-1 bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-blue-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <h1
                className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Your University, One Chat Away
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-100 sm:text-lg">
                Check timetables, verify fee status, search notices, book advisors, and manage
                deadlines through a single student support portal.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartChat}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-amber-500 px-6 py-3 font-display text-sm font-semibold text-blue-950 shadow-sm transition-all duration-200 hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
                >
                  <span>Start Chatting</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#services-grid"
                  className="inline-flex min-h-[46px] items-center rounded-xl px-4 py-3 text-sm font-medium text-blue-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                >
                  Explore services
                </a>
              </div>
            </div>

            {/* Hero Architectural Visual */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-blue-900 shadow-xl ring-1 ring-white/10 lg:aspect-auto lg:h-full lg:min-h-[300px]">
                {heroImgError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 p-8 text-center">
                    <GraduationCap className="h-12 w-12 text-amber-400" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-semibold text-white">
                      Smart University Portal
                    </p>
                  </div>
                ) : (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Modern sandstone and glass university campus courtyard in morning sunlight"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid (8 Cards) */}
      <section
        id="services-grid"
        aria-labelledby="services-heading"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="services-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Student Services
            </h2>
            <p className="mt-1.5 text-[15px] text-slate-600">
              Select any service below to open the assistant and send your request automatically.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectPrompt(service.prompt)}
              className="group flex h-full flex-col items-start rounded-2xl bg-white p-6 text-left shadow-sm ring-1 ring-slate-200/80 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-blue-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 transition-colors duration-200 group-hover:bg-blue-900">
                <ServiceIcon name={service.icon} />
              </span>

              <h3 className="mt-4 font-display text-[17px] font-semibold tracking-tight text-slate-900 group-hover:text-blue-900">
                {service.title}
              </h3>

              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-900 transition-colors group-hover:text-amber-700">
                <span>Ask assistant</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Recent Notices & Upcoming Deadlines */}
      <section
        aria-label="Campus updates"
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-16"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Recent Notices Panel */}
          <div className="flex flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Recent Notices</h2>
                <p className="mt-0.5 text-xs text-slate-500">Latest announcements from campus offices</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPrompt('Show me the latest university notices')}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-blue-900 transition-colors hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 rounded-sm"
              >
                Ask for more
              </button>
            </div>

            <ul className="divide-y divide-slate-100">
              {RECENT_NOTICES.map((notice) => (
                <li key={notice.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPrompt(notice.prompt)}
                    className="group block w-full px-6 py-4 text-left transition-colors hover:bg-slate-50/90 focus-visible:bg-blue-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-900"
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                      <span className="font-medium text-amber-700">{notice.department}</span>
                      <span aria-hidden="true">·</span>
                      <time className="tabular-nums">{notice.date}</time>
                    </div>
                    <h3 className="mt-1 font-display text-[15px] font-semibold text-slate-900 group-hover:text-blue-900">
                      {notice.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{notice.summary}</p>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Upcoming Deadlines Panel */}
          <div className="flex flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Upcoming Deadlines</h2>
                <p className="mt-0.5 text-xs text-slate-500">Important dates for Fall 2026 & Spring 2027</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPrompt('I want to add a reminder for an exam')}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-blue-900 transition-colors hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 rounded-sm"
              >
                Set reminder
              </button>
            </div>

            <ul className="divide-y divide-slate-100">
              {UPCOMING_DEADLINES.map((deadline) => (
                <li key={deadline.id}>
                  <button
                    type="button"
                    onClick={() => onSelectPrompt(deadline.prompt)}
                    className="group flex w-full items-start gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50/90 focus-visible:bg-blue-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-900"
                  >
                    <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-blue-50 py-2 text-center transition-colors group-hover:bg-blue-900 group-hover:text-white">
                      <span className="text-[11px] font-semibold tracking-wide text-blue-900/80 group-hover:text-amber-300">
                        {deadline.monthLabel}
                      </span>
                      <span className="font-display text-lg font-bold leading-tight text-blue-900 tabular-nums group-hover:text-white">
                        {deadline.dayLabel}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-500">
                        <span>{deadline.category}</span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span className="tabular-nums">{deadline.dueDate}</span>
                      </p>
                      <h3 className="mt-0.5 font-display text-[15px] font-semibold text-slate-900 group-hover:text-blue-900">
                        {deadline.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{deadline.detail}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works Strip */}
      <section
        aria-labelledby="how-it-works-heading"
        className="border-t border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900"
            >
              How it works
            </h2>
            <p className="mt-1.5 text-[15px] text-slate-600">
              Three straightforward steps to get university answers and save time on campus errands.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col">
                <span className="font-display text-sm font-bold text-amber-700 tabular-nums">
                  {step.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
