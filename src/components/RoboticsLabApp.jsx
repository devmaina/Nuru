import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  Trophy,
} from 'lucide-react';
import { SUBSCRIPTION_CYCLES, SYSTEM_PRODUCTS } from '../data/catalog';

const HARDWARE_MODULES = [
  {
    id: 'controller',
    name: 'NuruBot Dual-Core Controller',
    spec: 'Wi-Fi / BLE MCU · 18 GPIO · USB-C',
    grade: 'Grades 6–12',
    summary: 'Programmable robotics brain supporting visual block coding and MicroPython.',
  },
  {
    id: 'ultrasonic',
    name: 'Ultrasonic Obstacle Array (HC-SR04)',
    spec: '2cm – 400cm Range · 15° Beam',
    grade: 'Grades 4–9',
    summary: 'Real-time distance telemetry for autonomous obstacle-avoidance rovers.',
  },
  {
    id: 'linefollower',
    name: '5-Channel IR Line-Following Sensor',
    spec: 'High-Speed Optical Track Calibration',
    grade: 'Grades 5–12',
    summary: 'Precision path tracking for warehouse automation and robotics competitions.',
  },
  {
    id: 'arm',
    name: '4-DOF Servo Gripper Arm Kit',
    spec: 'Metal-Gear PWM Servos · 180° Sweep',
    grade: 'Grades 8–12',
    summary: 'Articulated pick-and-place engineering arm for sorting and automation labs.',
  },
];

const ROBOTICS_TEAMS = [
  { team: 'Team Nyota (Junior School)', challenge: 'Autonomous Line-Follower Rover', progress: '92%', lead: 'Grade 7 & 8' },
  { team: 'Team Kifaru (Senior School)', challenge: 'Smart Greenhouse Irrigation Bot', progress: '84%', lead: 'Form 3 & 4' },
  { team: 'Team Falcon (Coding Club)', challenge: 'Ultrasonic Maze Navigation', progress: '78%', lead: 'Grade 9' },
];

const DIRECTIONS = ['N', 'E', 'S', 'W'];
const BEACON_POS = { x: 3, y: 1 };
const OBSTACLE_POS = { x: 2, y: 2 };

export default function RoboticsLabApp({
  billingCycle,
  setBillingCycle,
  addToCart,
  updateQuantity,
  getCartQuantity,
  handleShare,
  onBookDemo,
}) {
  // Interactive 5x5 Rover Simulator
  const [rover, setRover] = useState({ x: 0, y: 4, dirIdx: 1 }); // starts bottom-left facing East
  const [commandLog, setCommandLog] = useState(['Rover booted at (0, 4) facing E']);
  const [beaconCollected, setBeaconCollected] = useState(false);

  const [selectedModuleId, setSelectedModuleId] = useState('controller');

  const roboticsPlan = useMemo(
    () =>
      SYSTEM_PRODUCTS.find((p) => p.id === 'robotics-lab-system') || {
        id: 'robotics-lab-system',
        name: 'Robotics & Coding Lab System',
        category: 'Robotics',
        productType: 'system',
        subscriptionPrices: { monthly: 9500, termly: 26500, annual: 76000 },
        price: 76000,
        unit: 'Managed Robotics Plan',
      },
    []
  );

  const activeCycleMeta = useMemo(
    () => SUBSCRIPTION_CYCLES.find((c) => c.id === billingCycle) || SUBSCRIPTION_CYCLES[2],
    [billingCycle]
  );

  const planPrice = roboticsPlan.subscriptionPrices[billingCycle];
  const cartKey = `${roboticsPlan.id}-${billingCycle}`;
  const cartQty = getCartQuantity(cartKey);

  const activeHardware =
    HARDWARE_MODULES.find((h) => h.id === selectedModuleId) || HARDWARE_MODULES[0];

  const moveRoverForward = () => {
    setRover((prev) => {
      const dir = DIRECTIONS[prev.dirIdx];
      let nx = prev.x;
      let ny = prev.y;
      if (dir === 'N') ny -= 1;
      if (dir === 'E') nx += 1;
      if (dir === 'S') ny += 1;
      if (dir === 'W') nx -= 1;

      if (nx < 0 || nx > 4 || ny < 0 || ny > 4) {
        setCommandLog((logs) => ['Arena boundary reached — halted safely.', ...logs].slice(0, 5));
        return prev;
      }
      if (nx === OBSTACLE_POS.x && ny === OBSTACLE_POS.y) {
        setCommandLog((logs) => ['Ultrasonic obstacle detected at (2, 2) — halted.', ...logs].slice(0, 5));
        return prev;
      }
      if (nx === BEACON_POS.x && ny === BEACON_POS.y) {
        setBeaconCollected(true);
        setCommandLog((logs) => ['Target beacon reached at (3, 1)! Sample picked.', ...logs].slice(0, 5));
      } else {
        setCommandLog((logs) => [`Moved ${dir} to (${nx}, ${ny})`, ...logs].slice(0, 5));
      }
      return { ...prev, x: nx, y: ny };
    });
  };

  const rotateRover = (delta) => {
    setRover((prev) => {
      const nextIdx = (prev.dirIdx + delta + 4) % 4;
      setCommandLog((logs) => [`Rotated to ${DIRECTIONS[nextIdx]}`, ...logs].slice(0, 5));
      return { ...prev, dirIdx: nextIdx };
    });
  };

  const resetRover = () => {
    setRover({ x: 0, y: 4, dirIdx: 1 });
    setBeaconCollected(false);
    setCommandLog(['Simulator reset to (0, 4) facing E']);
  };

  const distanceToObstacle = Math.abs(rover.x - OBSTACLE_POS.x) + Math.abs(rover.y - OBSTACLE_POS.y);

  return (
    <div className="bg-white">
      {/* Crisp White USP Hero */}
      <section className="bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#a16207]">
              <span className="w-6 h-0.5 bg-[#eab308]" />
              <span>Nuru Robotics &amp; Coding App · Hardware + Curriculum</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight leading-[1.06] text-zinc-950"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Build Real Rovers &amp; Code{' '}
              <span className="underline decoration-[#eab308] decoration-4 underline-offset-4">
                In Every Classroom.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Launch a complete 10-station school robotics club with programmable controllers, autonomous rovers, ultrasonic sensor kits, and competition coding tracks.
            </p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 w-full lg:w-[400px] shrink-0 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                Robotics &amp; Coding Subscription
              </span>
              <button
                type="button"
                onClick={() => handleShare(roboticsPlan)}
                aria-label="Share Robotics Lab App"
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
              <span className="text-xs text-zinc-600">10 Rover Stations</span>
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
                  onClick={() => addToCart(roboticsPlan, billingCycle)}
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

      {/* Interactive Autonomous Rover Arena */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <div className="grid lg:grid-cols-12 gap-8 items-start border border-zinc-200 rounded-2xl p-6 sm:p-8 bg-white">
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-[#a16207]">
                Autonomous Rover Simulator
              </p>
              <h2 className="text-2xl font-bold text-zinc-950">
                Test Obstacle Navigation &amp; Commands
              </h2>
              <p className="text-xs text-zinc-600">
                Drive the Nuru Rover from (0, 4) to the gold Target Beacon at (3, 1) while avoiding the obstacle at (2, 2).
              </p>
            </div>

            {/* 5x5 Arena Grid */}
            <div className="grid grid-cols-5 gap-2 max-w-sm">
              {Array.from({ length: 25 }).map((_, idx) => {
                const x = idx % 5;
                const y = Math.floor(idx / 5);
                const isRover = rover.x === x && rover.y === y;
                const isObstacle = OBSTACLE_POS.x === x && OBSTACLE_POS.y === y;
                const isBeacon = BEACON_POS.x === x && BEACON_POS.y === y;

                return (
                  <div
                    key={`${x}-${y}`}
                    className={`aspect-square rounded-lg border flex flex-col items-center justify-center text-[11px] font-mono ${
                      isRover
                        ? 'bg-[#0b0b0c] text-[#eab308] border-[#0b0b0c] font-bold'
                        : isObstacle
                          ? 'bg-zinc-200 text-zinc-700 border-zinc-300 font-semibold'
                          : isBeacon
                            ? beaconCollected
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-400 font-bold'
                              : 'bg-amber-50 text-[#a16207] border-[#eab308] font-bold'
                            : 'bg-white text-zinc-400 border-zinc-200'
                    }`}
                  >
                    {isRover ? (
                      <>
                        <Compass size={16} />
                        <span>{DIRECTIONS[rover.dirIdx]}</span>
                      </>
                    ) : isObstacle ? (
                      <span>BLOCK</span>
                    ) : isBeacon ? (
                      <span>{beaconCollected ? 'DONE' : 'GOAL'}</span>
                    ) : (
                      <span>
                        {x},{y}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 border border-zinc-200 rounded-xl bg-white">
                <p className="text-[11px] text-zinc-500">Coordinates</p>
                <p className="font-mono tabular-nums text-lg font-bold text-zinc-950">
                  ({rover.x}, {rover.y}) · {DIRECTIONS[rover.dirIdx]}
                </p>
              </div>
              <div className="p-3.5 border border-zinc-200 rounded-xl bg-white">
                <p className="text-[11px] text-zinc-500">Ultrasonic Dist.</p>
                <p className="font-mono tabular-nums text-lg font-bold text-[#a16207]">
                  {distanceToObstacle * 30} cm
                </p>
              </div>
              <div className="p-3.5 border border-zinc-200 rounded-xl bg-[#0b0b0c] text-white">
                <p className="text-[11px] text-zinc-400">Mission Status</p>
                <p className="font-mono text-sm font-bold text-[#eab308] mt-1">
                  {beaconCollected ? 'Beacon Captured' : 'Navigating'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={moveRoverForward}
                className="px-4 py-2.5 bg-[#eab308] text-[#0b0b0c] text-xs font-bold rounded-lg hover:bg-[#0b0b0c] hover:text-white transition-colors"
              >
                Step Forward
              </button>
              <button
                type="button"
                onClick={() => rotateRover(-1)}
                className="px-4 py-2.5 border border-zinc-300 text-zinc-900 text-xs font-semibold rounded-lg hover:bg-zinc-100"
              >
                Turn Left 90&deg;
              </button>
              <button
                type="button"
                onClick={() => rotateRover(1)}
                className="px-4 py-2.5 border border-zinc-300 text-zinc-900 text-xs font-semibold rounded-lg hover:bg-zinc-100"
              >
                Turn Right 90&deg;
              </button>
              <button
                type="button"
                onClick={resetRover}
                className="px-3.5 py-2.5 border border-zinc-300 text-zinc-700 text-xs font-semibold rounded-lg hover:bg-zinc-100 inline-flex items-center gap-1"
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>
            </div>

            <div className="border border-zinc-200 rounded-xl p-4 bg-white space-y-1.5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                Telemetry Console
              </p>
              {commandLog.map((entry, idx) => (
                <p key={idx} className="text-xs font-mono text-zinc-800">
                  {entry}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Hardware Kit Modules */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-zinc-950">
            Included Hardware Kits &amp; Sensor Modules
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HARDWARE_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedModuleId(mod.id)}
                className={`text-left p-5 rounded-xl border transition-colors space-y-2 ${
                  selectedModuleId === mod.id
                    ? 'border-[#eab308] bg-amber-50/60'
                    : 'border-zinc-200 bg-white hover:border-zinc-400'
                }`}
              >
                <Cpu size={18} className="text-[#ca8a04]" />
                <p className="text-sm font-bold text-zinc-950">{mod.name}</p>
                <p className="text-[11px] font-mono text-zinc-500">{mod.spec}</p>
                <p className="text-xs text-zinc-600 leading-relaxed">{mod.summary}</p>
              </button>
            ))}
          </div>
          <div className="border border-zinc-200 rounded-xl p-4 bg-white flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-zinc-950">
              Selected Kit: {activeHardware.name}
            </span>
            <span className="font-mono text-[#a16207]">
              Curriculum Track: {activeHardware.grade} · {activeHardware.spec}
            </span>
          </div>
        </div>

        {/* School Robotics Squads */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Trophy size={18} className="text-[#ca8a04]" />
            <h3 className="text-lg font-bold text-zinc-950">
              Student Robotics Club &amp; Competition Teams
            </h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {ROBOTICS_TEAMS.map((t) => (
              <div
                key={t.team}
                className="border border-zinc-200 rounded-xl p-5 bg-white space-y-2"
              >
                <p className="text-xs font-mono text-[#a16207]">{t.lead}</p>
                <h4 className="text-sm font-bold text-zinc-950">{t.team}</h4>
                <p className="text-xs text-zinc-600">{t.challenge}</p>
                <p className="font-mono tabular-nums text-xs font-bold text-zinc-950 pt-1">
                  Build Readiness: {t.progress}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
