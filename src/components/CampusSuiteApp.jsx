import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Minus,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CAMPUS_APPS,
  QUICK_TOOL_NAMES,
  SAMPLE_CAMPUS_EVENTS,
  SAMPLE_FEE_LEDGER,
  SAMPLE_PARENT_UPDATES,
  SAMPLE_STUDENT_ASSESSMENTS,
  SAMPLE_TIMETABLE_SLOTS,
  SUITE_CATEGORIES,
  SUITE_SUBSCRIPTION_PLANS,
} from '../data/campusApps';
import { SUBSCRIPTION_CYCLES } from '../data/catalog';

const ROLE_WORKBENCHES = [
  { id: 'School Management', label: 'Management' },
  { id: 'Teachers', label: 'Teachers' },
  { id: 'Students', label: 'Students' },
  { id: 'Parents', label: 'Parents' },
  { id: 'General & Campus', label: 'General & Campus' },
];

export default function CampusSuiteApp({
  billingCycle,
  setBillingCycle,
  addToCart,
  updateQuantity,
  getCartQuantity,
  handleShare,
  onBookDemo,
}) {
  const [activeCategory, setActiveCategory] = useState('All Apps');
  const [workbenchRole, setWorkbenchRole] = useState('School Management');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState(null);

  // Interactive workbench state for real live previews
  const [feeRows, setFeeRows] = useState(SAMPLE_FEE_LEDGER);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentGrade, setNewStudentGrade] = useState('Grade 8 East');

  const [assessmentRows, setAssessmentRows] = useState(
    SAMPLE_STUDENT_ASSESSMENTS.map((row, idx) => ({
      ...row,
      submitted: idx < 2,
    }))
  );

  const [parentNoteInput, setParentNoteInput] = useState('');
  const [parentNotes, setParentNotes] = useState(SAMPLE_PARENT_UPDATES);

  const activeCycleMeta = useMemo(
    () =>
      SUBSCRIPTION_CYCLES.find((c) => c.id === billingCycle) ||
      SUBSCRIPTION_CYCLES[2],
    [billingCycle]
  );

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAMPUS_APPS.filter((app) => {
      const matchesCat =
        activeCategory === 'All Apps' || app.category === activeCategory;
      const matchesSearch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.tagline.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleQuickToolSelect = (val) => {
    setSearchQuery(val);
    const exactMatch = CAMPUS_APPS.find(
      (a) => a.name.toLowerCase() === val.trim().toLowerCase()
    );
    if (exactMatch) {
      setSelectedApp(exactMatch);
      setWorkbenchRole(exactMatch.category);
    }
  };

  const handleRecordSamplePayment = (adm) => {
    setFeeRows((prev) =>
      prev.map((row) => {
        if (row.adm !== adm) return row;
        const nextPaid = Math.min(row.billed, row.paid + 5000);
        return {
          ...row,
          paid: nextPaid,
          status: nextPaid >= row.billed ? 'Cleared' : 'Balance',
        };
      })
    );
  };

  const handleQuickEnroll = (e) => {
    e.preventDefault();
    const cleaned = newStudentName.trim();
    if (cleaned.length < 2) return;
    const nextNum = 150 + feeRows.length;
    setFeeRows((prev) => [
      {
        adm: `NR-2026-${nextNum}`,
        student: cleaned,
        grade: newStudentGrade,
        billed: 24500,
        paid: 15000,
        status: 'Balance',
      },
      ...prev,
    ]);
    setNewStudentName('');
  };

  const toggleAssignmentStatus = (index) => {
    setAssessmentRows((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, submitted: !item.submitted } : item
      )
    );
  };

  const handleParentMessageSend = (e) => {
    e.preventDefault();
    const clean = parentNoteInput.trim();
    if (!clean) return;
    setParentNotes((prev) => [
      {
        date: 'Just Now',
        title: 'Guardian Message Logged',
        detail: clean,
      },
      ...prev,
    ]);
    setParentNoteInput('');
  };

  const totalBilledSample = feeRows.reduce((sum, r) => sum + r.billed, 0);
  const totalCollectedSample = feeRows.reduce((sum, r) => sum + r.paid, 0);
  const collectionPercent = Math.round(
    (totalCollectedSample / Math.max(1, totalBilledSample)) * 100
  );

  const featuredSuitePlan = SUITE_SUBSCRIPTION_PLANS[1];

  return (
    <div className="bg-white">
      {/* Crisp White USP Hero */}
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#a16207]">
              <span className="w-6 h-0.5 bg-[#eab308]" />
              <span>All-In-One School Operating Suite</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight leading-[1.06] text-zinc-950"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
                textWrap: 'balance',
              }}
            >
              Every School App{' '}
              <span className="underline decoration-[#eab308] decoration-4 underline-offset-4">
                Unified in One Place.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
              Eliminate disconnected spreadsheets. Run admissions, fees, CBC grading, timetables, online exams, library lending, and parent portals from one institutional subscription.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => addToCart(featuredSuitePlan, billingCycle)}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#eab308] text-[#0b0b0c] text-sm font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Activate Full Campus Suite</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border border-zinc-300 text-zinc-900 text-sm font-semibold rounded-lg hover:border-zinc-900 hover:bg-zinc-50 transition-colors whitespace-nowrap"
              >
                <span>Book Live Campus Walkthrough</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4 border border-zinc-200 rounded-2xl p-6 bg-white">
            <div>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-zinc-950">
                {CAMPUS_APPS.length}
              </p>
              <p className="text-xs text-zinc-600 mt-1">Built-In School Apps</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-zinc-950">
                4
              </p>
              <p className="text-xs text-zinc-600 mt-1">Role Portals Synced</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#a16207]">
                KES 4.5k
              </p>
              <p className="text-xs text-zinc-600 mt-1">Monthly Starting Plan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive In-App Live Workbench */}
      <section className="bg-white border-b border-zinc-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                Interactive Campus Workspace
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Preview live management, teacher, student, and parent workflows before deploying to your school.
              </p>
            </div>

            {/* Role Workspace Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-100 rounded-xl w-fit">
              {ROLE_WORKBENCHES.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setWorkbenchRole(role.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    workbenchRole === role.id
                      ? 'bg-[#0b0b0c] text-[#eab308]'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-zinc-200 rounded-2xl bg-white overflow-hidden">
            {/* Workbench Header Bar */}
            <div className="px-6 py-4 border-b border-zinc-200 bg-white flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm font-bold text-zinc-950">
                <Layers size={17} className="text-[#ca8a04]" />
                <span>{workbenchRole} Portal</span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  list="nuruCampusTools"
                  value={searchQuery}
                  onChange={(e) => handleQuickToolSelect(e.target.value)}
                  placeholder="Jump to any app (e.g. Fee Manager, Library)..."
                  className="w-full sm:w-72 px-3.5 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                />
                <datalist id="nuruCampusTools">
                  {QUICK_TOOL_NAMES.map((toolName) => (
                    <option key={toolName} value={toolName} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* Interactive Role View Content */}
            <div className="p-6">
              {workbenchRole === 'School Management' && (
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="p-4 border border-zinc-200 rounded-xl bg-white">
                      <p className="text-xs text-zinc-500">Term Billed Total</p>
                      <p className="font-mono tabular-nums text-xl font-bold text-zinc-950 mt-1">
                        KES {totalBilledSample.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4 border border-zinc-200 rounded-xl bg-white">
                      <p className="text-xs text-zinc-500">Collected To Date</p>
                      <p className="font-mono tabular-nums text-xl font-bold text-[#a16207] mt-1">
                        KES {totalCollectedSample.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4 border border-zinc-200 rounded-xl bg-[#0b0b0c] text-white">
                      <p className="text-xs text-zinc-400">Collection Rate</p>
                      <p className="font-mono tabular-nums text-xl font-bold text-[#eab308] mt-1">
                        {collectionPercent}%
                      </p>
                    </div>
                  </div>

                  <form
                    onSubmit={handleQuickEnroll}
                    className="flex flex-wrap items-center gap-2.5 pt-2"
                  >
                    <input
                      type="text"
                      value={newStudentName}
                      onChange={(e) => setNewStudentName(e.target.value)}
                      placeholder="Enroll new learner name..."
                      className="flex-1 min-w-[200px] px-3.5 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                    />
                    <select
                      value={newStudentGrade}
                      onChange={(e) => setNewStudentGrade(e.target.value)}
                      className="px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                    >
                      <option>Grade 7 West</option>
                      <option>Grade 8 East</option>
                      <option>Form 3 North</option>
                      <option>Form 4 Central</option>
                    </select>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#0b0b0c] text-white text-xs font-bold rounded-lg hover:bg-[#eab308] hover:text-[#0b0b0c] transition-colors whitespace-nowrap"
                    >
                      + Admit Learner
                    </button>
                  </form>

                  <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Adm No</th>
                          <th className="px-4 py-3 font-semibold">Learner</th>
                          <th className="px-4 py-3 font-semibold">Stream</th>
                          <th className="px-4 py-3 font-semibold text-right">Billed (KES)</th>
                          <th className="px-4 py-3 font-semibold text-right">Paid (KES)</th>
                          <th className="px-4 py-3 font-semibold text-right">Quick Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {feeRows.map((row) => (
                          <tr key={row.adm} className="hover:bg-zinc-50/70">
                            <td className="px-4 py-3 font-mono tabular-nums text-zinc-500">
                              {row.adm}
                            </td>
                            <td className="px-4 py-3 font-semibold text-zinc-950">
                              {row.student}
                            </td>
                            <td className="px-4 py-3 text-zinc-600">{row.grade}</td>
                            <td className="px-4 py-3 font-mono tabular-nums text-right text-zinc-800">
                              {row.billed.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 font-mono tabular-nums text-right font-bold text-zinc-950">
                              {row.paid.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-right">
                              {row.status === 'Cleared' ? (
                                <span className="font-semibold text-emerald-700">
                                  Cleared
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleRecordSamplePayment(row.adm)}
                                  className="px-2.5 py-1 bg-[#eab308] text-[#0b0b0c] font-bold rounded-md hover:bg-[#0b0b0c] hover:text-white transition-colors whitespace-nowrap"
                                >
                                  + KES 5,000
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {workbenchRole === 'Teachers' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-zinc-950">
                      Grade 8 East Master Timetable &amp; Lab Roster
                    </p>
                    <span className="text-xs font-mono text-[#a16207]">
                      0 Period Clashes · Synced to Staff Phones
                    </span>
                  </div>
                  <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Period</th>
                          <th className="px-4 py-3 font-semibold">Monday</th>
                          <th className="px-4 py-3 font-semibold">Tuesday</th>
                          <th className="px-4 py-3 font-semibold">Wednesday</th>
                          <th className="px-4 py-3 font-semibold">Thursday</th>
                          <th className="px-4 py-3 font-semibold">Friday</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {SAMPLE_TIMETABLE_SLOTS.map((slot) => (
                          <tr key={slot.time} className="hover:bg-zinc-50/70">
                            <td className="px-4 py-3 font-mono tabular-nums font-semibold text-zinc-900 whitespace-nowrap">
                              {slot.time}
                            </td>
                            <td className="px-4 py-3 text-zinc-700">{slot.mon}</td>
                            <td className="px-4 py-3 text-zinc-700">{slot.tue}</td>
                            <td className="px-4 py-3 text-zinc-700">{slot.wed}</td>
                            <td className="px-4 py-3 font-semibold text-[#a16207]">
                              {slot.thu}
                            </td>
                            <td className="px-4 py-3 text-zinc-700">{slot.fri}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {workbenchRole === 'Students' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-zinc-950">
                      CBC Assessment Portal &amp; Homework Turn-In
                    </p>
                    <span className="text-xs font-mono text-zinc-600">
                      {assessmentRows.filter((r) => r.submitted).length} /{' '}
                      {assessmentRows.length} Completed
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {assessmentRows.map((item, idx) => (
                      <div
                        key={item.assignment}
                        className="p-4 border border-zinc-200 rounded-xl bg-white flex items-start justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-[11px] font-mono uppercase text-[#a16207]">
                            {item.subject} · Due {item.due}
                          </p>
                          <p className="text-sm font-bold text-zinc-950">
                            {item.assignment}
                          </p>
                          <p className="text-xs text-zinc-600 font-mono tabular-nums">
                            Rubric: {item.rubric} · {item.score}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleAssignmentStatus(idx)}
                          className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                            item.submitted
                              ? 'bg-[#0b0b0c] text-[#eab308]'
                              : 'bg-[#eab308] text-[#0b0b0c] hover:bg-[#ca8a04] hover:text-white'
                          }`}
                        >
                          {item.submitted ? 'Submitted' : 'Mark Turned In'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {workbenchRole === 'Parents' && (
                <div className="grid md:grid-cols-12 gap-6">
                  <div className="md:col-span-7 space-y-3">
                    <p className="text-sm font-bold text-zinc-950">
                      Guardian Timeline &amp; Conduct Feed
                    </p>
                    <div className="space-y-2.5">
                      {parentNotes.map((note, i) => (
                        <div
                          key={i}
                          className="p-4 border border-zinc-200 rounded-xl bg-white space-y-1"
                        >
                          <p className="text-[11px] font-mono text-[#a16207]">
                            {note.date}
                          </p>
                          <p className="text-sm font-bold text-zinc-950">
                            {note.title}
                          </p>
                          <p className="text-xs text-zinc-600">{note.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-5 border border-zinc-200 rounded-xl p-5 bg-white space-y-3 h-fit">
                    <p className="text-sm font-bold text-zinc-950">
                      Parent Feedback Desk
                    </p>
                    <form onSubmit={handleParentMessageSend} className="space-y-3">
                      <textarea
                        rows={3}
                        value={parentNoteInput}
                        onChange={(e) => setParentNoteInput(e.target.value)}
                        placeholder="Send a transport, boarding, or academic note to the school desk..."
                        className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308] resize-none"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 px-4 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors"
                      >
                        Post Parent Note
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {workbenchRole === 'General & Campus' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-zinc-950">
                      Academic Term Calendar &amp; Events
                    </p>
                    <span className="text-xs font-mono text-zinc-500">
                      Synced across School Mini-Site &amp; Parent App
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {SAMPLE_CAMPUS_EVENTS.map((ev) => (
                      <div
                        key={ev.event}
                        className="p-4 border border-zinc-200 rounded-xl bg-white space-y-1.5"
                      >
                        <p className="text-xs font-mono font-bold text-[#a16207]">
                          {ev.date}
                        </p>
                        <p className="text-sm font-bold text-zinc-950">
                          {ev.event}
                        </p>
                        <p className="text-xs text-zinc-600">
                          {ev.owner} · {ev.venue}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Complete 30-App Institutional Directory */}
      <section className="bg-white py-12 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                All Built-In School Applications
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Every workflow built for school administrators, teachers, learners, and guardians—included in one subscription.
              </p>
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter apps (Grade Book, Fee Manager...)"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-zinc-100 rounded-xl w-fit max-w-full">
            {SUITE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#0b0b0c] text-[#eab308]'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredApps.length === 0 ? (
            <div className="border border-zinc-200 rounded-xl p-10 text-center space-y-3">
              <p className="text-base font-bold text-zinc-950">No matching apps</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All Apps');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-[#0b0b0c] text-white text-xs font-bold rounded-lg"
              >
                Show All Apps
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredApps.map((app) => (
                <article
                  key={app.id}
                  className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#ca8a04] hover:shadow-md transition-all"
                >
                  <div className="space-y-2">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#a16207]">
                      {app.category}
                    </p>
                    <h3 className="text-lg font-bold text-zinc-950">
                      {app.name}
                    </h3>
                    <p className="text-xs font-semibold text-zinc-800">
                      {app.tagline}
                    </p>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      {app.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-zinc-500 truncate">
                      {app.outcome}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedApp(app)}
                      className="px-3 py-1.5 bg-[#0b0b0c] text-white text-xs font-bold rounded-lg hover:bg-[#eab308] hover:text-[#0b0b0c] transition-colors whitespace-nowrap shrink-0"
                    >
                      Open App
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Suite Subscription Plans */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                Campus Suite Subscriptions
              </h2>
              <p className="text-sm text-zinc-600 mt-1">
                Flexible institutional billing with staff onboarding, updates, and priority support included.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-zinc-500 whitespace-nowrap">
                Billing cycle:
              </span>
              <div className="flex items-center gap-1 p-1 bg-[#0b0b0c] rounded-xl">
                {SUBSCRIPTION_CYCLES.map((cycle) => (
                  <button
                    key={cycle.id}
                    type="button"
                    onClick={() => setBillingCycle(cycle.id)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      billingCycle === cycle.id
                        ? 'bg-[#eab308] text-[#0b0b0c]'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {cycle.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {SUITE_SUBSCRIPTION_PLANS.map((plan) => {
              const cartKey = `${plan.id}-${billingCycle}`;
              const qty = getCartQuantity(cartKey);
              const price = plan.subscriptionPrices[billingCycle];
              return (
                <article
                  key={plan.id}
                  className="bg-white border border-zinc-200 rounded-2xl p-7 flex flex-col justify-between space-y-6 hover:border-[#ca8a04] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                        {plan.audience} · {plan.unit}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleShare(plan)}
                        aria-label={`Share ${plan.name}`}
                        className="p-2 border border-zinc-200 rounded-lg text-zinc-700 hover:bg-[#eab308] hover:text-[#0b0b0c] transition-colors"
                      >
                        <Share2 size={15} />
                      </button>
                    </div>

                    <h3 className="text-2xl font-bold text-zinc-950">{plan.name}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">
                      {plan.description}
                    </p>

                    <ul className="space-y-2.5 text-sm text-zinc-700 pt-1">
                      {plan.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={16}
                            className="text-[#ca8a04] shrink-0 mt-0.5"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-mono tabular-nums text-2xl font-bold text-zinc-950">
                          KES {price.toLocaleString()}
                        </span>
                        <span className="text-xs text-zinc-500">
                          {activeCycleMeta.suffix}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500">
                        {activeCycleMeta.label} subscription
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {qty > 0 ? (
                        <div className="flex items-center gap-2 bg-[#0b0b0c] text-white rounded-lg p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(cartKey, -1)}
                            className="p-2 rounded-md hover:bg-zinc-800 text-[#eab308]"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="font-mono tabular-nums text-xs font-bold px-2">
                            {qty} in Cart
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(cartKey, 1)}
                            className="p-2 rounded-md hover:bg-zinc-800 text-[#eab308]"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(plan, billingCycle)}
                          className="px-5 py-2.5 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors whitespace-nowrap"
                        >
                          Select {activeCycleMeta.label} Plan
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={onBookDemo}
                        className="px-4 py-2.5 border border-zinc-300 text-zinc-800 text-xs font-semibold rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap"
                      >
                        Request Demo
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive App Detail Drawer/Modal */}
      {selectedApp && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="bg-white border border-zinc-200 rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                  {selectedApp.category} · Included in Nuru Suite
                </p>
                <h3 className="text-2xl font-bold text-zinc-950">
                  {selectedApp.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                aria-label="Close app details"
                className="p-1.5 text-zinc-400 hover:text-zinc-950"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-zinc-900">
                {selectedApp.tagline}
              </p>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {selectedApp.description}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {selectedApp.sampleMetrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3.5 border border-zinc-200 rounded-xl bg-white"
                >
                  <p className="font-mono tabular-nums text-lg font-bold text-zinc-950">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>

            <div className="p-3.5 border border-zinc-200 rounded-xl bg-white flex items-center gap-2.5 text-xs text-zinc-800">
              <ShieldCheck size={16} className="text-[#ca8a04] shrink-0" />
              <span>{selectedApp.outcome}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => {
                  addToCart(featuredSuitePlan, billingCycle);
                  setSelectedApp(null);
                }}
                className="flex-1 py-2.5 px-4 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors"
              >
                Add Campus Suite ({activeCycleMeta.label}) to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedApp(null);
                  onBookDemo();
                }}
                className="py-2.5 px-4 border border-zinc-300 text-zinc-800 text-xs font-semibold rounded-lg hover:bg-zinc-100"
              >
                Book Live Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
