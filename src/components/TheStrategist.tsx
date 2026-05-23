import React, { useState, useEffect } from 'react';
import { Compass, FileText, Check, Copy, Loader2, ArrowRight, ExternalLink, Activity, Target, Zap, AlertTriangle } from 'lucide-react';
import { SwotData, StrategyData, WeekPlan } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface TheStrategistProps {
  businessName: string;
  website: string;
  swotData: SwotData | null;
  primaryGoal: string;
  setPrimaryGoal: (val: string) => void;
  strategyData: StrategyData | null;
  setStrategyData: (val: StrategyData) => void;
  onNext: () => void;
  clientMode?: 'company' | 'agency';
}

export default function TheStrategist({
  businessName,
  website,
  swotData,
  primaryGoal,
  setPrimaryGoal,
  strategyData,
  setStrategyData,
  onNext,
  clientMode = 'company'
}: TheStrategistProps) {
  const isAgency = clientMode === 'agency';
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState('');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  // Checked actions list to make the strategy an active checklist
  const [checkedActions, setCheckedActions] = useState<Record<string, boolean>>({});

  const goals = [
    { value: 'Increase Sales / Convert Purchases', label: 'Increase Sales (E-commerce / Retail)' },
    { value: 'Brand Awareness & Reach', label: 'Brand Awareness (Viral / Community Growth)' },
    { value: 'Lead Generation & B2B Inquiries', label: 'Lead Gen (Contact Forms / Newsletter signups)' },
    { value: 'Boost Local Store Visits / Offline Traffic', label: 'Local Store Traffic (Offline Foot Traffic)' },
    { value: 'Product Launch & Engagement Hub', label: 'Product Launch (New Service/Physical Goods rollout)' }
  ];

  const handleGenerateStrategy = async () => {
    if (!businessName) {
      setError("Please specify your Business Name in Step 1 first.");
      return;
    }
    if (!primaryGoal) {
      setError("Please select a Primary Goal first.");
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep("Mapping SWOT coordinates to marketing channels...");

    const intervals = [
      setTimeout(() => setLoadingStep("Segmenting a 30-day tactical timeline..."), 1500),
      setTimeout(() => setLoadingStep("Mapping granular KPIs for local tracking..."), 3000),
      setTimeout(() => setLoadingStep("Drafting executive CMO synthesis..."), 4500)
    ];

    try {
      const response = await fetch("/api/strategy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          website,
          primaryGoal,
          swot: swotData
        })
      });

      intervals.forEach(clearTimeout);

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "Failed to generate marketing strategy.");
      }

      const data: StrategyData = await response.json();
      setStrategyData(data);
      // Reset checklist
      setCheckedActions({});
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred during strategy generation.");
    } finally {
      intervals.forEach(clearTimeout);
      setLoading(false);
    }
  };

  const handleToggleCheck = (key: string) => {
    setCheckedActions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(label);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleCopyEntireStrategy = () => {
    if (!strategyData) return;
    let formattedText = `30-Day Digital Marketing Strategy for ${businessName}\n`;
    formattedText += `Primary Goal: ${primaryGoal}\n\n`;
    formattedText += `EXECUTIVE SUMMARY:\n${strategyData.executiveSummary}\n\n`;

    strategyData.weeks.forEach((wk) => {
      formattedText += `WEEK ${wk.weekNumber}: ${wk.focus}\n`;
      formattedText += `Actions:\n${wk.actions.map(a => `- [ ] ${a}`).join('\n')}\n`;
      formattedText += `KPIs to Track:\n${wk.kpis.map(k => `- ${k}`).join('\n')}\n\n`;
    });

    handleCopyText(formattedText, 'Strategy (All)');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {isAgency ? 'Step 2: Client CMO Roadmap Strategist' : 'Step 2: The Brand Strategist'}
          </h2>
          <p className="text-sm text-slate-500 mt-1 flex-wrap">
            {isAgency 
              ? `Formulate a comprehensive, step-by-step 30-day Growth Roadmap tailored for client: ${businessName}.`
              : 'Formulate a tailored, step-by-step 30-day CMO roadmap engineered for your specific growth model.'}
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-100">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          Powered by Gemini 3.5-Flash
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Setup & Goal Selection */}
        <div className="lg:col-span-4 space-y-6">
          {/* Goal selection config card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              Campaign Goal Blueprint
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="goalSelect">
                Primary Goal Option
              </label>
              <select
                id="goalSelect"
                value={primaryGoal}
                onChange={(e) => setPrimaryGoal(e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition cursor-pointer font-medium"
              >
                <option value="">-- Choose Your Goal --</option>
                {goals.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl flex items-start gap-2.5 text-xs font-medium">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleGenerateStrategy}
              disabled={loading || !primaryGoal}
              className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-sm active:scale-95 transition-all text-white flex justify-center items-center gap-2 cursor-pointer ${
                loading || !primaryGoal
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/10'
              }`}
              style={{ minHeight: '44px' }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Strategy...</span>
                </>
              ) : (
                <>
                  <Compass className="w-4 h-4" />
                  <span>Generate Strategy Roadmap</span>
                </>
              )}
            </button>
          </div>

          {/* Collapsible/Display SWOT Brief Context from Section 1 */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3.5">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-extrabold text-slate-700 tracking-widest uppercase flex items-center gap-2">
                <Target className="w-3.5 h-3.5 text-emerald-600" />
                Active SWOT Reference
              </h4>
              {swotData && (
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md border border-emerald-200">
                  Ready
                </span>
              )}
            </div>

            {swotData ? (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-500 leading-relaxed italic">
                  &quot;{swotData.competitorBrief.slice(0, 160)}...&quot;
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div className="p-2 border border-slate-200 bg-white rounded-lg">
                    <span className="block font-bold text-emerald-700">Strengths</span>
                    <span className="text-slate-500 font-medium truncate block mt-0.5">{swotData.strengths[0]}</span>
                  </div>
                  <div className="p-2 border border-slate-200 bg-white rounded-lg">
                    <span className="block font-bold text-amber-700">Weaknesses</span>
                    <span className="text-slate-500 font-medium truncate block mt-0.5">{swotData.weaknesses[0]}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-amber-50/50 border border-amber-200/40 rounded-xl text-center">
                <p className="text-xs font-medium text-amber-800 leading-relaxed">
                  No SWOT reference found. You can generate a SWOT in <strong>Setup & Analysis</strong> first for deeply optimized action tracks, but you can also generate a baseline strategy with just your Goal!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Showcase 30-Day Strategy Timeline */}
        <div className="lg:col-span-8 flex flex-col min-h-[450px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading-box"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-sm p-8 flex flex-col justify-center items-center text-center space-y-4"
              >
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-indigo-600 animate-spin"></div>
                  <Compass className="w-6 h-6 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-lg text-slate-800">Formulating Growth Blueprint</h4>
                  <p className="text-sm font-medium text-slate-400 max-w-sm animate-pulse">{loadingStep}</p>
                </div>
              </motion.div>
            ) : strategyData ? (
              <motion.div
                key="strategy-box"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Executive Outline banner */}
                <div className="p-5 bg-indigo-50/70 border border-indigo-100 rounded-2xl relative shadow-2xs">
                  <div className="flex justify-between items-start mb-2.5">
                    <h4 className="text-[10px] uppercase font-bold text-indigo-700 tracking-widest flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-indigo-600" />
                      Executive CMO Summary
                    </h4>
                    <span className="text-[10px] font-bold text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                      Goal: {primaryGoal.split('/')[0]}
                    </span>
                  </div>
                  <p className="text-sm font-semibold leading-relaxed text-slate-700">
                    {strategyData.executiveSummary}
                  </p>
                </div>

                {/* Week-by-Week Roadmap Cards */}
                <div className="space-y-5">
                  {strategyData.weeks.map((week) => (
                    <div
                      key={week.weekNumber}
                      className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-2xs hover:shadow-xs transition flex flex-col md:flex-row gap-5"
                    >
                      {/* Left: Week Focus branding */}
                      <div className="md:w-1/4 shrink-0 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 md:pr-5">
                        <div className="space-y-1.5">
                          <span className="text-2xl font-extrabold text-indigo-600">Week 0{week.weekNumber}</span>
                          <h4 className="font-bold text-sm text-slate-800 leading-snug">{week.focus}</h4>
                        </div>
                        <div className="hidden md:block pt-4">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Metrics / KPIs</span>
                          <div className="space-y-1 mt-1.5">
                            {week.kpis.map((k, idx) => (
                              <span key={idx} className="block text-xs font-semibold text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-100 truncate" title={k}>
                                {k}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Actions Checklist */}
                      <div className="flex-1 space-y-3">
                        <div className="flex justify-between items-center">
                          <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Tactical Actions</h5>
                          <button
                            onClick={() => handleCopyText(week.actions.map(act => `- ${act}`).join('\n'), `Week ${week.weekNumber}`)}
                            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer transition"
                            title={`Copy Week ${week.weekNumber} Actions`}
                          >
                            {copiedSection === `Week ${week.weekNumber}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>

                        <div className="space-y-2">
                          {week.actions.map((act, idx) => {
                            const uniqueKey = `w${week.weekNumber}-a${idx}`;
                            const isChecked = !!checkedActions[uniqueKey];
                            return (
                              <div
                                key={idx}
                                onClick={() => handleToggleCheck(uniqueKey)}
                                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                                  isChecked
                                    ? 'bg-slate-50/50 border-slate-200 text-slate-400'
                                    : 'bg-white hover:bg-slate-50 border-slate-100 text-slate-700 shadow-2xs'
                                }`}
                              >
                                <button
                                  className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                    isChecked
                                      ? 'bg-indigo-600 border-indigo-600 text-white'
                                      : 'border-slate-300 bg-white'
                                  }`}
                                  style={{ minHeight: '20px', minWidth: '20px' }}
                                >
                                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                </button>
                                <span className={`text-xs font-semibold leading-relaxed ${isChecked ? 'line-through text-slate-400' : ''}`}>
                                  {act}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Mobile KPIs block */}
                        <div className="block md:hidden pt-3 border-t border-slate-100">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Metrics / KPIs:</span>
                          <span className="text-xs font-semibold text-slate-500 block mt-1">
                            {week.kpis.join(", ")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer copy & proceed controls */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-100 p-4 rounded-xl border border-slate-200 gap-3">
                  <button
                    onClick={handleCopyEntireStrategy}
                    className="w-full sm:w-auto px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-xs tracking-wide shadow-xs flex justify-center items-center gap-2 cursor-pointer transition"
                    style={{ minHeight: '44px' }}
                  >
                    {copiedSection === 'Strategy (All)' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Roadmap Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Full 30-Day Strategy</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={onNext}
                    className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs tracking-wide shadow-sm flex justify-center items-center gap-2 cursor-pointer transition"
                    style={{ minHeight: '44px' }}
                  >
                    <span>Proceed to Content Creation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              // Initial Placeholder Setup
              <motion.div
                key="empty-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col justify-center items-center text-center space-y-5 bg-white shadow-2xs"
              >
                <div className="bg-slate-100 p-4 rounded-2xl text-slate-400">
                  <Compass className="w-10 h-10 stroke-[1.5]" />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h4 className="font-bold text-slate-800 text-lg">Growth Blueprint Builder</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Select your Campaign Goal on the left and unlock a week-by-week actionable roadmap showing precisely how to leverage market insights.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
