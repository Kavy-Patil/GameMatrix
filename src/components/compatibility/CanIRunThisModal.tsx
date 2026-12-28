import React, { useState } from 'react';
import {
  X,
  Cpu,
  Monitor,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  RefreshCw,
  Edit3,
  ShieldCheck,
  Info,
  ChevronDown,
  ChevronUp,
  Smartphone,
  LucideIcon,
} from 'lucide-react';
import { Game } from '../../types/game';
import {
  CompatibilityEvaluation,
  CompatibilityOutcome,
  ComponentStatus,
  DetectedHardware,
  HardwareScanStep,
  UserHardwareProfile,
} from '../../types/compatibility';
import { hardwareDetectionService } from '../../services/hardwareDetectionService';
import { compatibilityService } from '../../services/compatibilityService';
import { useDialog } from '../../hooks/useDialog';

interface CanIRunThisModalProps {
  game: Game;
  onClose: () => void;
}

const STATUS_BADGES: Record<ComponentStatus, { label: string; icon: LucideIcon; style: string }> = {
  meets: { label: 'Meets', icon: CheckCircle2, style: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
  likely: { label: 'Likely OK', icon: CheckCircle2, style: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' },
  below_recommended: { label: 'Below Recommended', icon: AlertTriangle, style: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  below_minimum: { label: 'Below Minimum', icon: XCircle, style: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
  unknown: { label: 'Not Checked', icon: HelpCircle, style: 'bg-slate-800 text-slate-400 border-slate-700' },
};

const OUTCOMES: Record<CompatibilityOutcome, { icon: LucideIcon; iconStyle: string; style: string }> = {
  SHOULD_RUN: { icon: CheckCircle2, iconStyle: 'text-emerald-400', style: 'bg-emerald-950/40 border-emerald-500/40' },
  MAY_REQUIRE_LOWER_SETTINGS: { icon: AlertTriangle, iconStyle: 'text-amber-400', style: 'bg-amber-950/40 border-amber-500/40' },
  DOES_NOT_MEET: { icon: XCircle, iconStyle: 'text-rose-400', style: 'bg-rose-950/40 border-rose-500/40' },
  INSUFFICIENT_DATA: { icon: HelpCircle, iconStyle: 'text-slate-400', style: 'bg-slate-900 border-slate-700' },
};

const MANUAL_FIELDS = [
  { key: 'cpu', label: 'Processor (CPU)', placeholder: 'e.g. Core i5-12400 or Ryzen 5 5600', isNumber: false },
  { key: 'gpu', label: 'Graphics Card (GPU)', placeholder: 'e.g. RTX 3060 or RX 6600', isNumber: false },
  { key: 'ram', label: 'Installed RAM (GB)', placeholder: 'e.g. 16', isNumber: true },
  { key: 'storage', label: 'Free Storage Space (GB)', placeholder: 'e.g. 100', isNumber: true },
] as const;

const NOTHING_DETECTED: DetectedHardware = { deviceMemoryApproximated: false };

const toGigabytes = (text: string) => {
  const amount = parseFloat(text);
  return amount > 0 ? amount : undefined;
};

const StatusBadge: React.FC<{ status: ComponentStatus }> = ({ status }) => {
  const { label, icon: Icon, style } = STATUS_BADGES[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold border whitespace-nowrap ${style}`}>
      <Icon className="w-3.5 h-3.5" />
      <span>{label}</span>
    </span>
  );
};

export const CanIRunThisModal: React.FC<CanIRunThisModalProps> = ({ game, onClose }) => {
  const [scanning, setScanning] = useState(false);
  const [scanSteps, setScanSteps] = useState<HardwareScanStep[]>([]);
  const [manual, setManual] = useState({ cpu: '', gpu: '', ram: '', storage: '' });
  const [showManualForm, setShowManualForm] = useState(false);
  const [result, setResult] = useState<{ profile: UserHardwareProfile; evaluation: CompatibilityEvaluation } | null>(null);
  const dialogRef = useDialog(true, onClose);

  const evaluate = (detected: DetectedHardware) => {
    const profile: UserHardwareProfile = {
      detected,
      manualCpu: manual.cpu.trim() || undefined,
      manualGpu: manual.gpu.trim() || undefined,
      manualRamGb: toGigabytes(manual.ram),
      manualStorageGb: toGigabytes(manual.storage),
    };
    const evaluation = compatibilityService.evaluateCompatibility(game.systemRequirements, profile);
    setResult({ profile, evaluation });
    // Ask straight away for anything the browser could not show
    setShowManualForm(evaluation.comparisons.some((row) => row.needsInput));
  };

  const handleScan = async () => {
    setScanning(true);
    setScanSteps([]);
    try {
      const detected = await hardwareDetectionService.scanHardware((step) =>
        setScanSteps((prev) =>
          prev.some((s) => s.id === step.id) ? prev.map((s) => (s.id === step.id ? step : s)) : [...prev, step]
        )
      );
      evaluate(detected);
    } finally {
      setScanning(false);
    }
  };

  const handleApplyManualSpecs = (e: React.FormEvent) => {
    e.preventDefault();
    evaluate(result?.profile.detected ?? NOTHING_DETECTED);
  };

  const profile = result?.profile;
  const evaluation = result?.evaluation;
  const outcome = evaluation && OUTCOMES[evaluation.overallOutcome];

  const browserMemory = profile?.detected.deviceMemoryGb;
  const summary = profile && [
    {
      label: 'CPU',
      value: profile.manualCpu ?? (profile.detected.cpuCores && `${profile.detected.cpuCores} logical cores`),
    },
    { label: 'GPU', value: profile.manualGpu ?? profile.detected.gpuRenderer },
    {
      label: 'RAM',
      value: profile.manualRamGb
        ? `${profile.manualRamGb} GB`
        : browserMemory && (browserMemory >= 8 ? `${browserMemory} GB or more` : `About ${browserMemory} GB`),
    },
    { label: 'Operating System', value: profile.detected.isMobile ? undefined : profile.detected.os },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="can-i-run-title"
    >
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0d121f] border border-white/[0.12] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 p-5 border-b border-slate-800/80 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 id="can-i-run-title" className="text-lg sm:text-xl font-bold text-white font-display">
                CAN I RUN THIS?
              </h2>
              <p className="text-xs text-slate-400">
                Check your PC against <span className="text-cyan-300 font-semibold">{game.title}</span>&apos;s published system requirements.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-xs text-slate-300">
          {!result ? (
            <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-950 border border-slate-800 text-center space-y-4">
              <Monitor className="w-10 h-10 text-cyan-400 mx-auto" />
              <div className="max-w-md mx-auto space-y-1">
                <h3 className="text-base font-bold text-white font-display">Check This PC</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Your browser can show part of your hardware: the graphics card, the number of processor cores and roughly how much memory you have. You can add the rest yourself.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleScan}
                  disabled={scanning}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider hover:opacity-95 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer disabled:opacity-50"
                >
                  {scanning ? 'Scanning PC...' : 'SCAN MY PC'}
                </button>
                {!showManualForm && (
                  <button
                    type="button"
                    onClick={() => setShowManualForm(true)}
                    className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Enter my parts instead
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>Check complete</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowManualForm(!showManualForm)}
                  aria-expanded={showManualForm}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{showManualForm ? 'Hide Form' : 'Edit / Enter Specs'}</span>
                  {showManualForm ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleScan}
                  disabled={scanning}
                  className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Scan this PC again"
                  aria-label="Scan this PC again"
                >
                  <RefreshCw className={`w-4 h-4 ${scanning ? 'animate-spin text-cyan-400' : ''}`} />
                </button>
              </div>
            </div>
          )}

          {/* Scan Progress */}
          {scanning && scanSteps.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 font-mono text-xs">
              {scanSteps.map((step) => (
                <div key={step.id} className="flex items-center justify-between gap-3 text-slate-300">
                  <div className="flex items-center gap-2">
                    {step.status === 'completed' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : step.status === 'skipped' ? (
                      <HelpCircle className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    ) : (
                      <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin shrink-0" />
                    )}
                    <span>{step.label}</span>
                  </div>
                  {step.detail && <span className="text-slate-400 text-[11px] text-right">{step.detail}</span>}
                </div>
              ))}
            </div>
          )}

          {profile?.detected.isMobile && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 flex items-start gap-2.5 leading-relaxed">
              <Smartphone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                You are on a phone or tablet, so its own hardware was not used. Enter the parts of the PC you will play on.
              </span>
            </div>
          )}

          {/* Outcome */}
          <div role="status">
            {evaluation && outcome && (
              <div className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${outcome.style}`}>
                <div className="flex items-center gap-3">
                  <outcome.icon className={`w-6 h-6 shrink-0 ${outcome.iconStyle}`} />
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase opacity-75 block">Result</span>
                    <h3 className="text-base sm:text-lg font-black tracking-wide uppercase font-display text-white">
                      {evaluation.headline}
                    </h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-300">{evaluation.summary}</p>
                {evaluation.details.length > 0 && (
                  <ul className="pt-2 border-t border-white/[0.08] space-y-1 text-xs text-slate-300/90 list-disc pl-4">
                    {evaluation.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Manual Entry */}
          {showManualForm && (
            <form
              onSubmit={handleApplyManualSpecs}
              className="p-4 sm:p-5 rounded-xl bg-slate-900/90 border border-cyan-500/30 space-y-4"
            >
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 font-mono flex items-center gap-1.5">
                  <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Your PC Parts</span>
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                  Fill in what you know. In Windows, Task Manager lists all of these under Performance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MANUAL_FIELDS.map((field) => (
                  <div key={field.key}>
                    <label htmlFor={`spec-${field.key}`} className="block text-slate-300 mb-1 font-semibold text-[11px]">
                      {field.label}
                    </label>
                    <input
                      id={`spec-${field.key}`}
                      type={field.isNumber ? 'number' : 'text'}
                      {...(field.isNumber ? { min: 0, step: 'any', inputMode: 'decimal' as const } : { maxLength: 80 })}
                      placeholder={field.placeholder}
                      value={manual[field.key]}
                      onChange={(e) => setManual((prev) => ({ ...prev, [field.key]: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-xs"
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowManualForm(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 cursor-pointer"
                >
                  Compare
                </button>
              </div>
            </form>
          )}

          {/* Hardware Summary */}
          {summary && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Your PC</h4>
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px]">
                {summary.map((item) => (
                  <div key={item.label} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 min-w-0">
                    <dt className="text-slate-400 mb-0.5 font-mono">{item.label}</dt>
                    <dd className="font-semibold text-slate-200 break-words">{item.value || 'Not known'}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Requirement-by-Requirement Comparison */}
          {evaluation && evaluation.comparisons.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Part by Part</h4>

              {/* Desktop Table */}
              <div className="hidden sm:block overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-900/70 font-mono text-[11px] text-slate-400 uppercase">
                      <th scope="col" className="py-2.5 px-3.5">Part</th>
                      <th scope="col" className="py-2.5 px-3.5">Your PC</th>
                      <th scope="col" className="py-2.5 px-3.5">Minimum</th>
                      <th scope="col" className="py-2.5 px-3.5">Recommended</th>
                      <th scope="col" className="py-2.5 px-3.5 text-right">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {evaluation.comparisons.map((row) => (
                      <tr key={row.component} className="align-top">
                        <th scope="row" className="py-2.5 px-3.5 font-bold text-white font-mono">{row.component}</th>
                        <td className="py-2.5 px-3.5 text-slate-200 w-[34%]">
                          {row.userValue}
                          {row.notes && <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">{row.notes}</p>}
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-400">{row.minimumValue || '—'}</td>
                        <td className="py-2.5 px-3.5 text-slate-400">{row.recommendedValue || '—'}</td>
                        <td className="py-2.5 px-3.5 text-right"><StatusBadge status={row.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="sm:hidden space-y-2.5">
                {evaluation.comparisons.map((row) => (
                  <div key={row.component} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white font-mono">{row.component}</span>
                      <StatusBadge status={row.status} />
                    </div>
                    <div className="text-[11px] text-slate-300">
                      <span className="text-slate-400 font-mono">Your PC: </span>
                      {row.userValue}
                    </div>
                    {row.notes && <p className="text-[11px] text-slate-400 leading-relaxed">{row.notes}</p>}
                    {(row.minimumValue || row.recommendedValue) && (
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 pt-1 border-t border-slate-800/60">
                        <div>
                          <span className="text-slate-400 font-mono block">Min:</span>
                          {row.minimumValue || '—'}
                        </div>
                        <div>
                          <span className="text-slate-400 font-mono block">Rec:</span>
                          {row.recommendedValue || '—'}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Privacy & Browser Limits */}
          <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/80 flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
            <ShieldCheck className="w-4 h-4 shrink-0 text-cyan-400" />
            <p>
              The check runs in your browser. The details of your PC are not sent to us or saved. A web page cannot read the exact processor, the amount of video memory or the free disk space.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>An estimate, not a promise that the game will run well.</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
