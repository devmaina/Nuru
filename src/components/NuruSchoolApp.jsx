import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Bus,
  Calendar,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  CreditCard,
  FileText,
  LayoutDashboard,
  Megaphone,
  Minus,
  Plus,
  Search,
  Share2,
  UserPlus,
  Users,
} from 'lucide-react';
import { SUBSCRIPTION_CYCLES } from '../data/catalog';

export const NURU_SCHOOL_APP_PLAN = {
  id: 'nuru-school-app-integrated',
  name: 'Nuru School App (All-Round Integrated OS)',
  category: 'School ERP',
  productType: 'system',
  unit: 'Complete School Rollout',
  subscriptionPrices: {
    monthly: 6500,
    termly: 18000,
    annual: 58000,
  },
  price: 58000,
  visualType: 'erp',
  description:
    'All-round connected school platform uniting admissions, daily attendance, CBC & 8-4-4 report cards, M-Pesa fee billing, boarding, transport, library, and parent communications.',
};

const INITIAL_LEARNERS = [
  {
    id: 'NR-101',
    name: 'Faith Achieng',
    grade: 'Grade 8 East',
    track: 'Boarding · Mara Wing',
    route: 'Campus Dormitory',
    attendance: 'Present',
    feeBilled: 28000,
    feePaid: 28000,
    scores: { math: 91, english: 88, science: 94, humanities: 86 },
    merits: 14,
    booksBorrowed: ['CBC Integrated Science Lab Manual'],
    guardianPhone: '+254 712 440 811',
  },
  {
    id: 'NR-102',
    name: 'Brian Kamau',
    grade: 'Grade 8 East',
    track: 'Day Scholar',
    route: 'Route B · Westlands',
    attendance: 'Present',
    feeBilled: 22500,
    feePaid: 17500,
    scores: { math: 82, english: 79, science: 85, humanities: 80 },
    merits: 9,
    booksBorrowed: ['Mathematics Practice Workbook 8', 'Microcontroller Starter Guide'],
    guardianPhone: '+254 722 908 312',
  },
  {
    id: 'NR-103',
    name: 'Mercy Chebet',
    grade: 'Form 3 North',
    track: 'Boarding · Amboseli Wing',
    route: 'Campus Dormitory',
    attendance: 'Late',
    feeBilled: 34000,
    feePaid: 34000,
    scores: { math: 76, english: 90, science: 78, humanities: 88 },
    merits: 18,
    booksBorrowed: [],
    guardianPhone: '+254 733 519 044',
  },
  {
    id: 'NR-104',
    name: 'Daniel Mutua',
    grade: 'Form 3 North',
    track: 'Day Scholar',
    route: 'Route A · South C',
    attendance: 'Absent',
    feeBilled: 26000,
    feePaid: 20000,
    scores: { math: 68, english: 72, science: 74, humanities: 70 },
    merits: 6,
    booksBorrowed: ['Physics Practicals Atlas'],
    guardianPhone: '+254 718 205 977',
  },
  {
    id: 'NR-105',
    name: 'Zainab Hassan',
    grade: 'Grade 7 West',
    track: 'Day Scholar',
    route: 'Route C · Kilimani',
    attendance: 'Present',
    feeBilled: 22500,
    feePaid: 22500,
    scores: { math: 89, english: 86, science: 90, humanities: 84 },
    merits: 12,
    booksBorrowed: ['Kiswahili Fasaha Kitabu 7'],
    guardianPhone: '+254 701 664 320',
  },
];

const INITIAL_ASSETS = [
  { code: 'STEM-04', title: 'Arduino & Sensor Robotics Kit (10-Station)', category: 'STEM Lab', holder: 'Grade 8 East', status: 'Checked Out' },
  { code: 'LIB-218', title: 'CBC Integrated Science Lab Manual', category: 'Library', holder: 'Faith Achieng', status: 'Checked Out' },
  { code: 'LIB-402', title: 'KCSE Gold Physics Revision Pack', category: 'Library', holder: 'Shelf A3', status: 'Available' },
  { code: 'PROJ-02', title: '4K Interactive Classroom Projector', category: 'EdTech', holder: 'AV Store', status: 'Available' },
];

const INITIAL_NOTICES = [
  { id: 'n1', audience: 'All Parents & Staff', time: 'Today · 08:15', title: 'Term 2 Science & STEM Open Day Confirmed', body: 'Parents and guardians are invited to tour the new 10-station STEM Lab this Friday at 10:00 AM.' },
  { id: 'n2', audience: 'Bursar & Guardians', time: 'Yesterday · 16:40', title: 'Automated M-Pesa Fee Receipts Active', body: 'All Paybill fee settlements now update student clearance balances and parent portals instantly.' },
];

const APP_MODULES = [
  { id: 'overview', label: 'Command Center', icon: LayoutDashboard },
  { id: 'students', label: 'Students & 360', icon: Users },
  { id: 'attendance', label: 'Roll Call & Gate', icon: ClipboardCheck },
  { id: 'academics', label: 'CBC & Reports', icon: FileText },
  { id: 'exams', label: 'Homework & Exams', icon: CheckSquare },
  { id: 'timetables', label: 'Timetables & Duty', icon: Calendar },
  { id: 'fees', label: 'Fees & M-Pesa', icon: CreditCard },
  { id: 'logistics', label: 'Boarding & Bus', icon: Bus },
  { id: 'assets', label: 'Library & STEM', icon: BookOpen },
  { id: 'comms', label: 'Staff & Notices', icon: Megaphone },
];

const INITIAL_TASKS = [
  { id: 't1', subject: 'Mathematics', title: 'Linear Equations Problem Set 4', due: 'Fri · 14:00', completed: true },
  { id: 't2', subject: 'Integrated Science', title: 'Titration Lab Pre-Work Quiz', due: 'Mon · 09:00', completed: false },
  { id: 't3', subject: 'English', title: 'Argumentative Essay Draft', due: 'Wed · 16:00', completed: false },
];

const INITIAL_DUTY_ROSTER = [
  { day: 'Monday', teacher: 'Mr. Peter Mwangi', zone: 'Main Gate & Assembly', covered: true },
  { day: 'Tuesday', teacher: 'Ms. Grace Njeri', zone: 'Prep Wing & Dining', covered: true },
  { day: 'Wednesday', teacher: 'Mr. Kevin Ouma', zone: 'Science Block & Bus Bay', covered: true },
  { day: 'Thursday', teacher: 'Ms. Beatrice Chepkwony', zone: 'Library & Evening Prep', covered: false },
];

function computeMean(scores) {
  const vals = Object.values(scores);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

function getCbcRubric(mean) {
  if (mean >= 85) return 'EE · Exceeding Expectations';
  if (mean >= 70) return 'ME · Meeting Expectations';
  if (mean >= 55) return 'AE · Approaching Expectations';
  return 'BE · Below Expectations';
}

export default function NuruSchoolApp({
  billingCycle,
  setBillingCycle,
  addToCart,
  updateQuantity,
  getCartQuantity,
  handleShare,
  onBookDemo,
}) {
  const [activeModule, setActiveModule] = useState('overview');
  const [learners, setLearners] = useState(INITIAL_LEARNERS);
  const [selectedLearnerId, setSelectedLearnerId] = useState(INITIAL_LEARNERS[0].id);
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All Streams');

  // Shared logistics, assets & announcements state
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [boardedRoutes, setBoardedRoutes] = useState({
    'Route A · South C': true,
    'Route B · Westlands': true,
    'Route C · Kilimani': false,
  });
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [dutyRoster, setDutyRoster] = useState(INITIAL_DUTY_ROSTER);

  // Forms inside workspace
  const [admitName, setAdmitName] = useState('');
  const [admitGrade, setAdmitGrade] = useState('Grade 7 West');
  const [admitTrack, setAdmitTrack] = useState('Day Scholar');
  const [admitPhone, setAdmitPhone] = useState('');

  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeAudience, setNoticeAudience] = useState('All Parents & Staff');
  const [noticeBody, setNoticeBody] = useState('');

  const activeCycleMeta = useMemo(
    () =>
      SUBSCRIPTION_CYCLES.find((c) => c.id === billingCycle) ||
      SUBSCRIPTION_CYCLES[2],
    [billingCycle]
  );

  const planPrice = NURU_SCHOOL_APP_PLAN.subscriptionPrices[billingCycle];
  const cartKey = `${NURU_SCHOOL_APP_PLAN.id}-${billingCycle}`;
  const cartQty = getCartQuantity(cartKey);

  const filteredLearners = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return learners.filter((l) => {
      const matchGrade = gradeFilter === 'All Streams' || l.grade === gradeFilter;
      const matchQ =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.id.toLowerCase().includes(q) ||
        l.grade.toLowerCase().includes(q);
      return matchGrade && matchQ;
    });
  }, [learners, searchTerm, gradeFilter]);

  const selectedLearner = useMemo(
    () => learners.find((l) => l.id === selectedLearnerId) || learners[0],
    [learners, selectedLearnerId]
  );

  // Live aggregated school metrics across all integrated modules
  const metrics = useMemo(() => {
    const total = learners.length;
    const presentCount = learners.filter((l) => l.attendance === 'Present').length;
    const lateCount = learners.filter((l) => l.attendance === 'Late').length;
    const totalBilled = learners.reduce((s, l) => s + l.feeBilled, 0);
    const totalPaid = learners.reduce((s, l) => s + l.feePaid, 0);
    const collectionPct = Math.round((totalPaid / Math.max(1, totalBilled)) * 100);
    const avgMean = Math.round(
      learners.reduce((s, l) => s + computeMean(l.scores), 0) / Math.max(1, total)
    );
    const checkedOutAssets = assets.filter((a) => a.status === 'Checked Out').length;

    return {
      total,
      presentCount,
      lateCount,
      attendancePct: Math.round(((presentCount + lateCount) / Math.max(1, total)) * 100),
      totalBilled,
      totalPaid,
      collectionPct,
      avgMean,
      checkedOutAssets,
    };
  }, [learners, assets]);

  // Cross-module mutators
  const setAttendance = (id, status) => {
    setLearners((prev) =>
      prev.map((l) => (l.id === id ? { ...l, attendance: status } : l))
    );
  };

  const recordMpesaPayment = (id, amount) => {
    setLearners((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, feePaid: Math.min(l.feeBilled, l.feePaid + amount) }
          : l
      )
    );
  };

  const updateSubjectScore = (id, subject, delta) => {
    setLearners((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const nextScore = Math.max(0, Math.min(100, l.scores[subject] + delta));
        return {
          ...l,
          scores: { ...l.scores, [subject]: nextScore },
        };
      })
    );
  };

  const awardMeritPoint = (id) => {
    setLearners((prev) =>
      prev.map((l) => (l.id === id ? { ...l, merits: l.merits + 1 } : l))
    );
  };

  const handleAdmitLearner = (e) => {
    e.preventDefault();
    const cleanName = admitName.trim();
    if (cleanName.length < 2) return;
    const nextId = `NR-${101 + learners.length}`;
    const isBoarding = admitTrack.startsWith('Boarding');
    const newStudent = {
      id: nextId,
      name: cleanName,
      grade: admitGrade,
      track: admitTrack,
      route: isBoarding ? 'Campus Dormitory' : 'Route B · Westlands',
      attendance: 'Present',
      feeBilled: isBoarding ? 32000 : 22500,
      feePaid: 10000,
      scores: { math: 80, english: 82, science: 84, humanities: 79 },
      merits: 5,
      booksBorrowed: [],
      guardianPhone: admitPhone.trim() || '+254 719 301 330',
    };
    setLearners((prev) => [newStudent, ...prev]);
    setSelectedLearnerId(nextId);
    setAdmitName('');
    setAdmitPhone('');
  };

  const toggleAssetStatus = (code) => {
    setAssets((prev) =>
      prev.map((asset) => {
        if (asset.code !== code) return asset;
        const willBeOut = asset.status === 'Available';
        return {
          ...asset,
          status: willBeOut ? 'Checked Out' : 'Available',
          holder: willBeOut ? selectedLearner.name : 'Shelf / Store',
        };
      })
    );
  };

  const handlePublishNotice = (e) => {
    e.preventDefault();
    const t = noticeTitle.trim();
    const b = noticeBody.trim();
    if (!t || !b) return;
    setNotices((prev) => [
      {
        id: `n-${Date.now()}`,
        audience: noticeAudience,
        time: 'Just Now',
        title: t,
        body: b,
      },
      ...prev,
    ]);
    setNoticeTitle('');
    setNoticeBody('');
  };

  return (
    <div className="bg-white">
      {/* USP Header Strip */}
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#a16207]">
              <span className="w-6 h-0.5 bg-[#eab308]" />
              <span>Nuru School App · Connected Campus OS</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight leading-[1.06] text-zinc-950"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Run Your Entire School{' '}
              <span className="underline decoration-[#eab308] decoration-4 underline-offset-4">
                From One Live System.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Admissions, morning roll call, CBC report cards, M-Pesa fee tracking, school buses, boarding, library assets, and parent notices—fully synced across every department.
            </p>
          </div>

          {/* Subscription Conversion Box */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 w-full lg:w-[410px] shrink-0 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                All-Round School Plan
              </span>
              <button
                type="button"
                onClick={() => handleShare(NURU_SCHOOL_APP_PLAN)}
                aria-label="Share Nuru School App"
                className="p-1.5 border border-zinc-200 rounded-lg text-zinc-700 hover:bg-[#eab308] hover:text-[#0b0b0c] transition-colors"
              >
                <Share2 size={14} />
              </button>
            </div>

            {/* Billing Cycle Switcher */}
            <div className="flex items-center gap-1 p-1 bg-[#0b0b0c] rounded-xl">
              {SUBSCRIPTION_CYCLES.map((cycle) => (
                <button
                  key={cycle.id}
                  type="button"
                  onClick={() => setBillingCycle(cycle.id)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap ${
                    billingCycle === cycle.id
                      ? 'bg-[#eab308] text-[#0b0b0c]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {cycle.label}
                </button>
              ))}
            </div>

            <div className="flex items-baseline justify-between pt-1">
              <div>
                <span className="font-mono tabular-nums text-2xl font-extrabold text-zinc-950">
                  KES {planPrice.toLocaleString()}
                </span>
                <span className="text-xs text-zinc-500 ml-1">
                  {activeCycleMeta.suffix}
                </span>
              </div>
              <span className="text-xs text-zinc-600">All 8 Modules</span>
            </div>

            <div className="flex items-center gap-2">
              {cartQty > 0 ? (
                <div className="flex-1 flex items-center justify-between bg-[#0b0b0c] text-white rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(cartKey, -1)}
                    className="p-2 rounded-md hover:bg-zinc-800 text-[#eab308]"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-mono tabular-nums text-xs font-bold">
                    {cartQty} in Cart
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
                  onClick={() => addToCart(NURU_SCHOOL_APP_PLAN, billingCycle)}
                  className="flex-1 py-2.5 px-4 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <span>Select {activeCycleMeta.label} Plan</span>
                  <ArrowRight size={14} />
                </button>
              )}
              <button
                type="button"
                onClick={onBookDemo}
                className="py-2.5 px-3.5 border border-zinc-300 text-zinc-800 text-xs font-semibold rounded-lg hover:bg-zinc-100 transition-colors inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>Demo</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Live Workspace Shell (Sidebar + Live Connected Modules) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="border border-zinc-200 rounded-2xl bg-white overflow-hidden grid lg:grid-cols-12">
          {/* Left Module Sidebar */}
          <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-zinc-200 bg-white p-4 space-y-5">
            <div className="px-2 pt-1">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Integrated Modules
              </p>
              <p className="text-sm font-bold text-zinc-950 mt-0.5">
                Nuru Campus Workspace
              </p>
            </div>

            <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
              {APP_MODULES.map((mod) => {
                const Icon = mod.icon;
                const active = activeModule === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModule(mod.id)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-left transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#0b0b0c] text-[#eab308]'
                        : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                    }`}
                  >
                    <Icon size={15} className="shrink-0" />
                    <span className="truncate">{mod.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Quick Learner Focus Selector synced across modules */}
            <div className="pt-4 border-t border-zinc-200 space-y-2 px-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                Active Learner Record
              </p>
              <select
                value={selectedLearner.id}
                onChange={(e) => setSelectedLearnerId(e.target.value)}
                className="w-full px-3 py-2 text-xs font-semibold bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
              >
                {learners.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.id} · {l.name}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-zinc-500">
                {selectedLearner.grade} · {selectedLearner.track}
              </p>
            </div>
          </aside>

          {/* Right Live Interactive Workspace */}
          <div className="lg:col-span-9 bg-white flex flex-col">
            {/* Live Synced Top KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-zinc-200 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
              <div className="p-4">
                <p className="text-xs text-zinc-500">Enrolled Learners</p>
                <p className="font-mono tabular-nums text-xl font-bold text-zinc-950 mt-0.5">
                  {metrics.total}
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs text-zinc-500">Today Attendance</p>
                <p className="font-mono tabular-nums text-xl font-bold text-zinc-950 mt-0.5">
                  {metrics.attendancePct}%
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs text-zinc-500">Fees Collected</p>
                <p className="font-mono tabular-nums text-xl font-bold text-[#a16207] mt-0.5">
                  {metrics.collectionPct}%
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs text-zinc-500">School Mean Score</p>
                <p className="font-mono tabular-nums text-xl font-bold text-zinc-950 mt-0.5">
                  {metrics.avgMean}%
                </p>
              </div>
            </div>

            {/* Module Content Viewport */}
            <div className="p-6 space-y-6 flex-1">
              {/* 01. COMMAND CENTER */}
              {activeModule === 'overview' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950">
                        Live School Command Overview
                      </h2>
                      <p className="text-xs text-zinc-600">
                        Updates made in Attendance, Fees, CBC Grades, or Assets reflect here instantly.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModule('students')}
                      className="px-3.5 py-2 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors"
                    >
                      + Admit New Learner
                    </button>
                  </div>

                  {/* Active Learner Unified 360 Summary Card */}
                  <div className="border border-zinc-200 rounded-xl p-5 bg-white space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono text-[#a16207]">
                          {selectedLearner.id} · {selectedLearner.grade} · {selectedLearner.track}
                        </p>
                        <h3 className="text-lg font-bold text-zinc-950 mt-0.5">
                          {selectedLearner.name}
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveModule('academics')}
                          className="px-3 py-1.5 border border-zinc-300 text-xs font-semibold rounded-lg hover:bg-zinc-100"
                        >
                          Edit Grades
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveModule('fees')}
                          className="px-3 py-1.5 bg-[#0b0b0c] text-[#eab308] text-xs font-bold rounded-lg"
                        >
                          Fee Ledger
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2 border-t border-zinc-100">
                      <div>
                        <span className="text-zinc-500 block">Attendance</span>
                        <span className="font-bold text-zinc-950">{selectedLearner.attendance}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Fee Balance</span>
                        <span className="font-mono tabular-nums font-bold text-zinc-950">
                          KES {(selectedLearner.feeBilled - selectedLearner.feePaid).toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Academic Mean</span>
                        <span className="font-mono tabular-nums font-bold text-zinc-950">
                          {computeMean(selectedLearner.scores)}%
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Merit Points</span>
                        <span className="font-mono tabular-nums font-bold text-[#a16207]">
                          {selectedLearner.merits} pts
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Latest Campus Notices */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-zinc-950">
                        Campus Circulars &amp; Dispatches
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveModule('comms')}
                        className="text-xs font-semibold text-[#a16207] hover:underline"
                      >
                        Post Notice
                      </button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {notices.slice(0, 2).map((n) => (
                        <div
                          key={n.id}
                          className="border border-zinc-200 rounded-xl p-4 bg-white space-y-1.5"
                        >
                          <p className="text-[11px] font-mono text-zinc-500">
                            {n.audience} · {n.time}
                          </p>
                          <p className="text-sm font-bold text-zinc-950">{n.title}</p>
                          <p className="text-xs text-zinc-600 leading-relaxed">{n.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 02. STUDENTS & ADMISSIONS 360 */}
              {activeModule === 'students' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleAdmitLearner}
                    className="border border-zinc-200 rounded-xl p-4 bg-white space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-950">
                      <UserPlus size={15} className="text-[#ca8a04]" />
                      <span>Quick Learner Admission (NEMIS Synced)</span>
                    </div>
                    <div className="grid sm:grid-cols-4 gap-2.5">
                      <input
                        type="text"
                        value={admitName}
                        onChange={(e) => setAdmitName(e.target.value)}
                        placeholder="Learner full name"
                        className="px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                      />
                      <select
                        value={admitGrade}
                        onChange={(e) => setAdmitGrade(e.target.value)}
                        className="px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg"
                      >
                        <option>Grade 7 West</option>
                        <option>Grade 8 East</option>
                        <option>Form 3 North</option>
                      </select>
                      <select
                        value={admitTrack}
                        onChange={(e) => setAdmitTrack(e.target.value)}
                        className="px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg"
                      >
                        <option>Day Scholar</option>
                        <option>Boarding · Mara Wing</option>
                        <option>Boarding · Amboseli Wing</option>
                      </select>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors"
                      >
                        Admit Learner
                      </button>
                    </div>
                  </form>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                      />
                      <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by admission no or name..."
                        className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                      />
                    </div>
                    <select
                      value={gradeFilter}
                      onChange={(e) => setGradeFilter(e.target.value)}
                      className="px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg"
                    >
                      <option>All Streams</option>
                      <option>Grade 7 West</option>
                      <option>Grade 8 East</option>
                      <option>Form 3 North</option>
                    </select>
                  </div>

                  <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Adm No</th>
                          <th className="px-4 py-3 font-semibold">Name</th>
                          <th className="px-4 py-3 font-semibold">Stream &amp; Wing</th>
                          <th className="px-4 py-3 font-semibold">Guardian Phone</th>
                          <th className="px-4 py-3 font-semibold text-right">Merits</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {filteredLearners.map((l) => (
                          <tr
                            key={l.id}
                            onClick={() => setSelectedLearnerId(l.id)}
                            className={`cursor-pointer transition-colors ${
                              selectedLearner.id === l.id
                                ? 'bg-amber-50/70'
                                : 'hover:bg-zinc-50'
                            }`}
                          >
                            <td className="px-4 py-3 font-mono tabular-nums text-zinc-500">
                              {l.id}
                            </td>
                            <td className="px-4 py-3 font-bold text-zinc-950">{l.name}</td>
                            <td className="px-4 py-3 text-zinc-600">
                              {l.grade} · {l.track}
                            </td>
                            <td className="px-4 py-3 font-mono text-zinc-600">
                              {l.guardianPhone}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={(ev) => {
                                  ev.stopPropagation();
                                  awardMeritPoint(l.id);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 border border-zinc-300 rounded-md font-mono tabular-nums font-bold text-zinc-900 hover:bg-[#eab308]"
                              >
                                <Award size={12} />
                                <span>{l.merits}</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 03. ATTENDANCE & GATE */}
              {activeModule === 'attendance' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950">
                        Morning Roll Call &amp; Smart Gate Check
                      </h2>
                      <p className="text-xs text-zinc-600">
                        Mark learner status below—absent learners trigger automatic guardian alerts.
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-xs font-bold text-[#a16207]">
                      {metrics.presentCount} Present · {metrics.lateCount} Late
                    </span>
                  </div>

                  <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Learner</th>
                          <th className="px-4 py-3 font-semibold">Stream</th>
                          <th className="px-4 py-3 font-semibold">Current Status</th>
                          <th className="px-4 py-3 font-semibold text-right">Mark Roll Call</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {learners.map((l) => (
                          <tr key={l.id} className="hover:bg-zinc-50/60">
                            <td className="px-4 py-3 font-semibold text-zinc-950">
                              {l.name}{' '}
                              <span className="font-mono text-zinc-400 font-normal">
                                ({l.id})
                              </span>
                            </td>
                            <td className="px-4 py-3 text-zinc-600">{l.grade}</td>
                            <td className="px-4 py-3 font-semibold text-zinc-900">
                              {l.attendance}
                            </td>
                            <td className="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                              {['Present', 'Late', 'Absent'].map((status) => (
                                <button
                                  key={status}
                                  type="button"
                                  onClick={() => setAttendance(l.id, status)}
                                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
                                    l.attendance === status
                                      ? 'bg-[#0b0b0c] text-[#eab308]'
                                      : 'border border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                                  }`}
                                >
                                  {status}
                                </button>
                              ))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 04. ACADEMICS, CBC RUBRICS & REPORT CARDS */}
              {activeModule === 'academics' && (
                <div className="grid md:grid-cols-12 gap-6">
                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950">
                        CBC Grade Book &amp; Live Scoring
                      </h2>
                      <p className="text-xs text-zinc-600">
                        Adjust marks for <span className="font-bold">{selectedLearner.name}</span> to preview automated rubric updates.
                      </p>
                    </div>

                    <div className="border border-zinc-200 rounded-xl divide-y divide-zinc-100">
                      {[
                        { key: 'math', label: 'Mathematics' },
                        { key: 'english', label: 'English & Literature' },
                        { key: 'science', label: 'Integrated Science & STEM' },
                        { key: 'humanities', label: 'Social Studies & Humanities' },
                      ].map((subj) => {
                        const score = selectedLearner.scores[subj.key];
                        return (
                          <div
                            key={subj.key}
                            className="p-3.5 flex items-center justify-between gap-4 text-xs"
                          >
                            <div>
                              <p className="font-bold text-zinc-950">{subj.label}</p>
                              <p className="text-zinc-500">{getCbcRubric(score)}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateSubjectScore(selectedLearner.id, subj.key, -3)}
                                className="p-1.5 border border-zinc-300 rounded-md hover:bg-zinc-100"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="font-mono tabular-nums font-bold text-sm w-10 text-center">
                                {score}%
                              </span>
                              <button
                                type="button"
                                onClick={() => updateSubjectScore(selectedLearner.id, subj.key, 3)}
                                className="p-1.5 border border-zinc-300 rounded-md hover:bg-zinc-100"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Branded Report Card Preview */}
                  <div className="md:col-span-5 border border-zinc-200 rounded-xl p-5 bg-white space-y-4 h-fit">
                    <div className="border-b border-zinc-200 pb-3">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#a16207]">
                        Instant Report Card Preview
                      </p>
                      <h3 className="text-base font-bold text-zinc-950 mt-0.5">
                        {selectedLearner.name}
                      </h3>
                      <p className="text-xs text-zinc-500">
                        {selectedLearner.id} · {selectedLearner.grade}
                      </p>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-zinc-600">Overall Mean</span>
                        <span className="font-mono tabular-nums font-bold text-zinc-950">
                          {computeMean(selectedLearner.scores)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-600">CBC Performance Level</span>
                        <span className="font-bold text-[#a16207]">
                          {getCbcRubric(computeMean(selectedLearner.scores)).split(' · ')[0]}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-600">Fee Clearance</span>
                        <span className="font-bold text-zinc-950">
                          {selectedLearner.feePaid >= selectedLearner.feeBilled
                            ? 'Cleared'
                            : `Balance KES ${(selectedLearner.feeBilled - selectedLearner.feePaid).toLocaleString()}`}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center gap-2 text-xs text-zinc-700">
                      <CheckCircle2 size={15} className="text-[#ca8a04] shrink-0" />
                      <span>Ready for parent portal &amp; crest-printed export.</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 05. FEES & M-PESA */}
              {activeModule === 'fees' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950">
                        Fee Billing &amp; M-Pesa Reconciliation
                      </h2>
                      <p className="text-xs text-zinc-600">
                        Total Billed: <span className="font-mono font-bold">KES {metrics.totalBilled.toLocaleString()}</span> · Collected: <span className="font-mono font-bold text-[#a16207]">KES {metrics.totalPaid.toLocaleString()}</span>
                      </p>
                    </div>
                  </div>

                  <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Learner</th>
                          <th className="px-4 py-3 font-semibold text-right">Billed (KES)</th>
                          <th className="px-4 py-3 font-semibold text-right">Paid (KES)</th>
                          <th className="px-4 py-3 font-semibold text-right">Balance (KES)</th>
                          <th className="px-4 py-3 font-semibold text-right">M-Pesa Settlement</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {learners.map((l) => {
                          const balance = l.feeBilled - l.feePaid;
                          return (
                            <tr key={l.id} className="hover:bg-zinc-50/60">
                              <td className="px-4 py-3 font-semibold text-zinc-950">
                                {l.name}
                                <span className="block text-[11px] font-normal text-zinc-500">
                                  {l.grade} · {l.track}
                                </span>
                              </td>
                              <td className="px-4 py-3 font-mono tabular-nums text-right">
                                {l.feeBilled.toLocaleString()}
                              </td>
                              <td className="px-4 py-3 font-mono tabular-nums text-right font-bold">
                                {l.feePaid.toLocaleString()}
                              </td>
                              <td className="px-4 py-3 font-mono tabular-nums text-right font-bold text-[#a16207]">
                                {balance.toLocaleString()}
                              </td>
                              <td className="px-4 py-3 text-right">
                                {balance === 0 ? (
                                  <span className="font-bold text-emerald-700">Cleared</span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => recordMpesaPayment(l.id, 3000)}
                                    className="px-3 py-1 bg-[#eab308] text-[#0b0b0c] font-bold rounded-md hover:bg-[#0b0b0c] hover:text-white transition-colors whitespace-nowrap"
                                  >
                                    + Record KES 3,000
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 06. BOARDING & TRANSPORT */}
              {activeModule === 'logistics' && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-zinc-200 rounded-xl p-5 bg-white space-y-4">
                    <h2 className="text-base font-bold text-zinc-950">
                      School Bus Route Tracking
                    </h2>
                    <div className="space-y-3">
                      {Object.entries(boardedRoutes).map(([routeName, arrived]) => (
                        <div
                          key={routeName}
                          className="p-3 border border-zinc-200 rounded-lg flex items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <p className="font-bold text-zinc-950">{routeName}</p>
                            <p className="text-zinc-500">
                              {arrived ? 'Arrived at Campus Gate' : 'En Route to School'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setBoardedRoutes((p) => ({ ...p, [routeName]: !arrived }))
                            }
                            className={`px-3 py-1.5 font-bold rounded-lg transition-colors ${
                              arrived
                                ? 'bg-[#0b0b0c] text-[#eab308]'
                                : 'bg-[#eab308] text-[#0b0b0c]'
                            }`}
                          >
                            {arrived ? 'On Campus' : 'Mark Arrived'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-zinc-200 rounded-xl p-5 bg-white space-y-4">
                    <h2 className="text-base font-bold text-zinc-950">
                      Boarding &amp; Dining Wings
                    </h2>
                    <div className="space-y-2.5 text-xs">
                      {learners
                        .filter((l) => l.track.startsWith('Boarding'))
                        .map((boarder) => (
                          <div
                            key={boarder.id}
                            className="p-3 border border-zinc-200 rounded-lg flex items-center justify-between"
                          >
                            <div>
                              <p className="font-bold text-zinc-950">{boarder.name}</p>
                              <p className="text-zinc-500">{boarder.track}</p>
                            </div>
                            <span className="font-mono font-semibold text-[#a16207]">
                              {boarder.attendance === 'Absent' ? 'Ex-eat Logged' : 'In Residence'}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 07. LIBRARY & STEM ASSETS */}
              {activeModule === 'assets' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950">
                        Library Books &amp; STEM Lab Equipment
                      </h2>
                      <p className="text-xs text-zinc-600">
                        Issuing an available item assigns it directly to <span className="font-bold">{selectedLearner.name}</span>.
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-700">
                      {metrics.checkedOutAssets} Checked Out
                    </span>
                  </div>

                  <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Code</th>
                          <th className="px-4 py-3 font-semibold">Asset Title</th>
                          <th className="px-4 py-3 font-semibold">Category</th>
                          <th className="px-4 py-3 font-semibold">Current Holder</th>
                          <th className="px-4 py-3 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {assets.map((asset) => (
                          <tr key={asset.code} className="hover:bg-zinc-50/60">
                            <td className="px-4 py-3 font-mono text-zinc-500">{asset.code}</td>
                            <td className="px-4 py-3 font-bold text-zinc-950">{asset.title}</td>
                            <td className="px-4 py-3 text-zinc-600">{asset.category}</td>
                            <td className="px-4 py-3 text-zinc-700">{asset.holder}</td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => toggleAssetStatus(asset.code)}
                                className={`px-3 py-1 font-bold rounded-md whitespace-nowrap transition-colors ${
                                  asset.status === 'Available'
                                    ? 'bg-[#eab308] text-[#0b0b0c] hover:bg-[#0b0b0c] hover:text-white'
                                    : 'bg-[#0b0b0c] text-[#eab308]'
                                }`}
                              >
                                {asset.status === 'Available' ? 'Issue Item' : 'Mark Returned'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 08. STAFF & NOTICES */}
              {activeModule === 'comms' && (
                <div className="grid md:grid-cols-12 gap-6">
                  <div className="md:col-span-5 border border-zinc-200 rounded-xl p-5 bg-white space-y-3 h-fit">
                    <h2 className="text-base font-bold text-zinc-950">
                      Publish Campus Notice
                    </h2>
                    <form onSubmit={handlePublishNotice} className="space-y-3 text-xs">
                      <input
                        type="text"
                        value={noticeTitle}
                        onChange={(e) => setNoticeTitle(e.target.value)}
                        placeholder="Circular headline..."
                        className="w-full px-3 py-2 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308]"
                      />
                      <select
                        value={noticeAudience}
                        onChange={(e) => setNoticeAudience(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-zinc-300 rounded-lg"
                      >
                        <option>All Parents &amp; Staff</option>
                        <option>Teaching Staff Only</option>
                        <option>Grade 8 &amp; Form 4 Guardians</option>
                      </select>
                      <textarea
                        rows={3}
                        value={noticeBody}
                        onChange={(e) => setNoticeBody(e.target.value)}
                        placeholder="Write short announcement..."
                        className="w-full px-3 py-2 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#eab308] resize-none"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 bg-[#eab308] text-[#0b0b0c] font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors"
                      >
                        Send School Notice
                      </button>
                    </form>
                  </div>

                  <div className="md:col-span-7 space-y-3">
                    <h2 className="text-base font-bold text-zinc-950">
                      Noticeboard &amp; Parent Feed
                    </h2>
                    {notices.map((n) => (
                      <div
                        key={n.id}
                        className="border border-zinc-200 rounded-xl p-4 bg-white space-y-1.5"
                      >
                        <p className="text-[11px] font-mono text-[#a16207]">
                          {n.audience} · {n.time}
                        </p>
                        <p className="text-sm font-bold text-zinc-950">{n.title}</p>
                        <p className="text-xs text-zinc-600 leading-relaxed">{n.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 09. HOMEWORK & ONLINE EXAMS */}
              {activeModule === 'exams' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950">
                        Assignments, Homework &amp; Online Exams
                      </h2>
                      <p className="text-xs text-zinc-600">
                        Tracking digital submissions for <span className="font-bold">{selectedLearner.name}</span>.
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#a16207]">
                      {tasks.filter((t) => t.completed).length} / {tasks.length} Turned In
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    {tasks.map((task) => (
                      <div
                        key={task.id}
                        className="border border-zinc-200 rounded-xl p-4 bg-white flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="text-[11px] font-mono text-[#a16207]">
                            {task.subject} · Due {task.due}
                          </p>
                          <p className="text-sm font-bold text-zinc-950">{task.title}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setTasks((prev) =>
                              prev.map((row) =>
                                row.id === task.id
                                  ? { ...row, completed: !row.completed }
                                  : row
                              )
                            )
                          }
                          className={`w-full py-2 text-xs font-bold rounded-lg transition-colors ${
                            task.completed
                              ? 'bg-[#0b0b0c] text-[#eab308]'
                              : 'bg-[#eab308] text-[#0b0b0c] hover:bg-[#0b0b0c] hover:text-white'
                          }`}
                        >
                          {task.completed ? 'Submitted & Graded' : 'Mark Turned In'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 10. TIMETABLES & TEACHER DUTY ROSTER */}
              {activeModule === 'timetables' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold text-zinc-950">
                        Weekly Staff Duty Roster &amp; Relief Cover
                      </h2>
                      <p className="text-xs text-zinc-600">
                        Confirm teacher duty check-ins across campus blocks and evening prep.
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-700">
                      {dutyRoster.filter((d) => d.covered).length} / {dutyRoster.length} Confirmed
                    </span>
                  </div>

                  <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Day</th>
                          <th className="px-4 py-3 font-semibold">Assigned Teacher</th>
                          <th className="px-4 py-3 font-semibold">Campus Zone</th>
                          <th className="px-4 py-3 font-semibold text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {dutyRoster.map((row) => (
                          <tr key={row.day} className="hover:bg-zinc-50/60">
                            <td className="px-4 py-3 font-bold text-zinc-950">{row.day}</td>
                            <td className="px-4 py-3 text-zinc-800">{row.teacher}</td>
                            <td className="px-4 py-3 text-zinc-600">{row.zone}</td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  setDutyRoster((prev) =>
                                    prev.map((d) =>
                                      d.day === row.day
                                        ? { ...d, covered: !d.covered }
                                        : d
                                    )
                                  )
                                }
                                className={`px-3 py-1 font-bold rounded-md whitespace-nowrap transition-colors ${
                                  row.covered
                                    ? 'bg-[#0b0b0c] text-[#eab308]'
                                    : 'bg-[#eab308] text-[#0b0b0c]'
                                }`}
                              >
                                {row.covered ? 'Checked In' : 'Confirm Duty'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
