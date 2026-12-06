import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  CheckCircle2,
  FlaskConical,
  Microscope,
  Minus,
  Plus,
  Share2,
  Zap,
} from 'lucide-react';
import { SUBSCRIPTION_CYCLES, SYSTEM_PRODUCTS } from '../data/catalog';

const LAB_BENCHES = [
  { id: 'physics', label: 'Physics · Circuits', icon: Zap },
  { id: 'chemistry', label: 'Chemistry · pH & Titration', icon: FlaskConical },
  { id: 'biology', label: 'Biology · Microscopy', icon: Microscope },
];

const REAGENTS = [
  { id: 'hcl', name: 'Hydrochloric Acid (0.1M HCl)', ph: 1.1, indicator: 'Red (Litmus) · Colorless (Phenolphthalein)', color: 'bg-red-500' },
  { id: 'ethanoic', name: 'Ethanoic Acid (Vinegar)', ph: 3.2, indicator: 'Orange-Red (Universal Indicator)', color: 'bg-orange-500' },
  { id: 'water', name: 'Distilled Water (H2O)', ph: 7.0, indicator: 'Neutral Green (Universal Indicator)', color: 'bg-emerald-600' },
  { id: 'ammonia', name: 'Ammonia Solution (NH3)', ph: 11.1, indicator: 'Blue (Litmus) · Pink (Phenolphthalein)', color: 'bg-sky-600' },
  { id: 'naoh', name: 'Sodium Hydroxide (0.1M NaOH)', ph: 13.0, indicator: 'Deep Violet (Universal) · Magenta (Phenolphthalein)', color: 'bg-indigo-700' },
];

const SPECIMENS = [
  { id: 'onion', name: 'Onion Epidermal Cells', stain: 'Iodine Solution', structures: 'Cell wall, vacuole, peripheral nucleus visible', viewNote: 'Clear rectangular brickwork lattice across brightfield view.' },
  { id: 'stomata', name: 'Leaf Lower Epidermis', stain: 'Safranin / Wet Mount', structures: 'Guard cells, stomatal pores, chloroplasts', viewNote: 'Kidney-shaped guard cells controlling gas exchange.' },
  { id: 'blood', name: 'Human Blood Smear', stain: 'Giemsa Stain', structures: 'Biconcave erythrocytes, lobed neutrophils', viewNote: 'Uniform red blood cell distribution with stained leukocytes.' },
];

const INITIAL_LAB_STOCK = [
  { code: 'STEM-M10', item: 'Monocular Optical Microscopes (40x–1000x)', available: 18, needed: 20, status: 'Ready' },
  { code: 'STEM-C04', item: 'Borosilicate 50ml Burettes & Pipette Sets', available: 24, needed: 24, status: 'Ready' },
  { code: 'STEM-P09', item: 'Digital Ammeter, Voltmeter & Resistor Kits', available: 12, needed: 15, status: 'Restock Flagged' },
  { code: 'STEM-S02', item: 'Digital pH & Temperature Lab Probes', available: 10, needed: 10, status: 'Ready' },
];

export default function StemLabApp({
  billingCycle,
  setBillingCycle,
  addToCart,
  updateQuantity,
  getCartQuantity,
  handleShare,
  onBookDemo,
}) {
  const [activeBench, setActiveBench] = useState('physics');

  // Physics Circuit Bench state
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(6);

  // Chemistry pH Bench state
  const [selectedReagentId, setSelectedReagentId] = useState('hcl');

  // Biology Microscope Bench state
  const [selectedSpecimenId, setSelectedSpecimenId] = useState('onion');
  const [magnification, setMagnification] = useState(100);

  // Apparatus stock counter
  const [labStock, setLabStock] = useState(INITIAL_LAB_STOCK);

  const stemPlan = useMemo(
    () =>
      SYSTEM_PRODUCTS.find((p) => p.id === 'stem-lab-system') || {
        id: 'stem-lab-system',
        name: 'STEM Science Lab System',
        category: 'STEM Labs',
        productType: 'system',
        subscriptionPrices: { monthly: 8500, termly: 24000, annual: 68000 },
        price: 68000,
        unit: 'Managed STEM Lab Plan',
      },
    []
  );

  const activeCycleMeta = useMemo(
    () => SUBSCRIPTION_CYCLES.find((c) => c.id === billingCycle) || SUBSCRIPTION_CYCLES[2],
    [billingCycle]
  );

  const planPrice = stemPlan.subscriptionPrices[billingCycle];
  const cartKey = `${stemPlan.id}-${billingCycle}`;
  const cartQty = getCartQuantity(cartKey);

  const currentAmps = (voltage / Math.max(1, resistance)).toFixed(2);
  const powerWatts = (voltage * Number(currentAmps)).toFixed(1);
  const activeReagent = REAGENTS.find((r) => r.id === selectedReagentId) || REAGENTS[0];
  const activeSpecimen = SPECIMENS.find((s) => s.id === selectedSpecimenId) || SPECIMENS[0];

  const handleRequestUnit = (code) => {
    setLabStock((prev) =>
      prev.map((row) =>
        row.code === code
          ? { ...row, available: row.available + 2, status: 'Requisitioned' }
          : row
      )
    );
  };

  return (
    <div className="bg-white">
      {/* Crisp White USP Hero */}
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#a16207]">
              <span className="w-6 h-0.5 bg-[#eab308]" />
              <span>Nuru STEM Science App · Physics · Chemistry · Biology</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight leading-[1.06] text-zinc-950"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Practical Science Labs{' '}
              <span className="underline decoration-[#eab308] decoration-4 underline-offset-4">
                Built for CBC &amp; KCSE.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Equip every campus science wing with virtual simulation benches, digital lab probes, optical microscopes, and termly reagent replenishment on one predictable subscription.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 w-full lg:w-[400px] shrink-0 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                STEM Science Lab Subscription
              </span>
              <button
                type="button"
                onClick={() => handleShare(stemPlan)}
                aria-label="Share STEM Lab App"
                className="p-1.5 border border-zinc-200 rounded-lg text-zinc-700 hover:bg-[#eab308] hover:text-[#0b0b0c] transition-colors"
              >
                <Share2 size={14} />
              </button>
            </div>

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
              <span className="text-xs text-zinc-600">Hardware + Software</span>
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
                  onClick={() => addToCart(stemPlan, billingCycle)}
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

      {/* Interactive Virtual Science Workbench */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-zinc-950 tracking-tight">
              Interactive Science Lab Benches
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Test live Physics, Chemistry, and Biology curriculum simulations designed for classroom smartboards and student tablets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-100 rounded-xl w-fit">
            {LAB_BENCHES.map((bench) => {
              const Icon = bench.icon;
              return (
                <button
                  key={bench.id}
                  type="button"
                  onClick={() => setActiveBench(bench.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    activeBench === bench.id
                      ? 'bg-[#0b0b0c] text-[#eab308]'
                      : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  <Icon size={14} />
                  <span>{bench.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bench Viewport */}
        <div className="border border-zinc-200 rounded-2xl bg-white p-6 sm:p-8">
          {activeBench === 'physics' && (
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6 space-y-5">
                <div className="space-y-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                    Physics Practical · Ohm&apos;s Law (V = IR)
                  </p>
                  <h3 className="text-xl font-bold text-zinc-950">
                    DC Circuit &amp; Power Telemetry Bench
                  </h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-zinc-700 mb-1.5">
                      <span>Supply Voltage (V)</span>
                      <span className="font-mono tabular-nums text-zinc-950">{voltage} V</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={24}
                      step={1}
                      value={voltage}
                      onChange={(e) => setVoltage(Number(e.target.value))}
                      className="w-full accent-[#ca8a04]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-zinc-700 mb-1.5">
                      <span>Load Resistance (R)</span>
                      <span className="font-mono tabular-nums text-zinc-950">{resistance} &Omega;</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={24}
                      step={1}
                      value={resistance}
                      onChange={(e) => setResistance(Number(e.target.value))}
                      className="w-full accent-[#ca8a04]"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-6 grid grid-cols-3 gap-4">
                <div className="p-4 border border-zinc-200 rounded-xl bg-white">
                  <p className="text-xs text-zinc-500">Current (I)</p>
                  <p className="font-mono tabular-nums text-2xl font-bold text-zinc-950 mt-1">
                    {currentAmps} A
                  </p>
                </div>
                <div className="p-4 border border-zinc-200 rounded-xl bg-white">
                  <p className="text-xs text-zinc-500">Power (P)</p>
                  <p className="font-mono tabular-nums text-2xl font-bold text-[#a16207] mt-1">
                    {powerWatts} W
                  </p>
                </div>
                <div className="p-4 border border-zinc-200 rounded-xl bg-[#0b0b0c] text-white">
                  <p className="text-xs text-zinc-400">Fuse Status</p>
                  <p className="font-mono text-sm font-bold text-[#eab308] mt-2">
                    {Number(currentAmps) > 5 ? 'Overload Guard' : 'Safe Nominal'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeBench === 'chemistry' && (
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6 space-y-4">
                <p className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                  Chemistry Practical · Acids, Bases &amp; Indicators
                </p>
                <h3 className="text-xl font-bold text-zinc-950">
                  Interactive pH &amp; Reagent Analyzer
                </h3>
                <div className="flex flex-wrap gap-2">
                  {REAGENTS.map((reagent) => (
                    <button
                      key={reagent.id}
                      type="button"
                      onClick={() => setSelectedReagentId(reagent.id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                        selectedReagentId === reagent.id
                          ? 'bg-[#0b0b0c] text-[#eab308] border-[#0b0b0c]'
                          : 'bg-white text-zinc-800 border-zinc-300 hover:border-zinc-900'
                      }`}
                    >
                      {reagent.name.split(' (')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-6 border border-zinc-200 rounded-xl p-5 bg-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-zinc-950">{activeReagent.name}</span>
                  <span className="font-mono tabular-nums text-2xl font-extrabold text-zinc-950">
                    pH {activeReagent.ph.toFixed(1)}
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-zinc-100 overflow-hidden">
                  <div
                    className={`h-full ${activeReagent.color} transition-all duration-200`}
                    style={{ width: `${(activeReagent.ph / 14) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-zinc-700">
                  <span className="font-bold">Indicator Observation:</span> {activeReagent.indicator}
                </p>
              </div>
            </div>
          )}

          {activeBench === 'biology' && (
            <div className="grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6 space-y-4">
                <p className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                  Biology Practical · Cellular Microscopy
                </p>
                <h3 className="text-xl font-bold text-zinc-950">
                  Digital Specimen Slide Viewer
                </h3>

                <div className="flex flex-wrap gap-2">
                  {SPECIMENS.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setSelectedSpecimenId(sp.id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                        selectedSpecimenId === sp.id
                          ? 'bg-[#0b0b0c] text-[#eab308] border-[#0b0b0c]'
                          : 'bg-white text-zinc-800 border-zinc-300 hover:border-zinc-900'
                      }`}
                    >
                      {sp.name}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-zinc-600">Objective Lens:</span>
                  {[40, 100, 400].map((mag) => (
                    <button
                      key={mag}
                      type="button"
                      onClick={() => setMagnification(mag)}
                      className={`px-3 py-1 font-mono text-xs font-bold rounded-md ${
                        magnification === mag
                          ? 'bg-[#eab308] text-[#0b0b0c]'
                          : 'bg-zinc-100 text-zinc-700'
                      }`}
                    >
                      {mag}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-6 border border-zinc-200 rounded-xl p-5 bg-[#0b0b0c] text-white space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-[#eab308]">
                  <span>{activeSpecimen.name}</span>
                  <span>MAG: {magnification}x</span>
                </div>
                <p className="text-xs text-zinc-300">
                  <span className="font-bold text-white">Stain:</span> {activeSpecimen.stain}
                </p>
                <p className="text-xs text-zinc-300">
                  <span className="font-bold text-white">Key Structures:</span> {activeSpecimen.structures}
                </p>
                <p className="text-xs text-zinc-400 pt-2 border-t border-zinc-800">
                  {activeSpecimen.viewNote}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* School Science Apparatus & Reagent Stock Tracker */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-zinc-950">
              Science Apparatus &amp; Lab Inventory
            </h3>
            <span className="text-xs font-mono text-zinc-500">Termly Replenishment Ready</span>
          </div>

          <div className="overflow-x-auto border border-zinc-200 rounded-xl bg-white">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Code</th>
                  <th className="px-4 py-3 font-semibold">Apparatus / Kit</th>
                  <th className="px-4 py-3 font-semibold text-right">Available</th>
                  <th className="px-4 py-3 font-semibold text-right">Target</th>
                  <th className="px-4 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {labStock.map((row) => (
                  <tr key={row.code} className="hover:bg-zinc-50/70">
                    <td className="px-4 py-3 font-mono text-zinc-500">{row.code}</td>
                    <td className="px-4 py-3 font-bold text-zinc-950">{row.item}</td>
                    <td className="px-4 py-3 font-mono tabular-nums text-right font-bold">
                      {row.available}
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums text-right text-zinc-600">
                      {row.needed}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleRequestUnit(row.code)}
                        className="px-3 py-1 bg-[#eab308] text-[#0b0b0c] font-bold rounded-md hover:bg-[#0b0b0c] hover:text-white transition-colors whitespace-nowrap"
                      >
                        + Request +2 Units
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Curriculum Benefits Row */}
        <div className="grid sm:grid-cols-3 gap-5 pt-2">
          {[
            { icon: Atom, title: 'Zero Lab Breakage Gaps', text: 'Broken glassware and depleted titration reagents are replaced seamlessly on schedule.' },
            { icon: Microscope, title: 'CBE STEM Pathway Ready', text: 'Structured Senior School STEM practical guides for Physics, Chemistry, and Biology.' },
            { icon: CheckCircle2, title: 'Teacher Lab Onboarding', text: 'Hands-on training ensures every science teacher runs safe, engaging weekly practicals.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border border-zinc-200 rounded-xl p-5 bg-white space-y-2">
                <Icon size={18} className="text-[#ca8a04]" />
                <h4 className="text-sm font-bold text-zinc-950">{item.title}</h4>
                <p className="text-xs text-zinc-600 leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
