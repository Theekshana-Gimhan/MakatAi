import React, { useState } from 'react';
import { TrendingUp, Coins, Eye, Percent, Award, Sparkles, HelpCircle, Check, RotateCcw, DollarSign, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface AnalyticsDashboardProps {
  businessName: string;
  primaryGoal: string;
  budget: string;
  clientMode?: 'company' | 'agency';
}

export default function AnalyticsDashboard({ businessName, primaryGoal, budget, clientMode = 'company' }: AnalyticsDashboardProps) {
  const isAgency = clientMode === 'agency';

  // Input parameters for ROI Simulator
  const initialBudget = parseFloat(budget) || 500;
  const [simBudget, setSimBudget] = useState<number>(initialBudget);
  const [simCpc, setSimCpc] = useState<number>(1.25);
  const [simConvRate, setSimConvRate] = useState<number>(2.5); // percentage e.g. 2.5%
  const [simLtv, setSimLtv] = useState<number>(180); // Customer Lifetime Value in $
  const [simRetainer, setSimRetainer] = useState<number>(1200); // Monthly Agency Retainer Fee

  // Compute metrics
  const estimatedClicks = Math.floor(simBudget / simCpc);
  const estimatedConversions = Math.floor((estimatedClicks * simConvRate) / 100);
  const acquisitionCost = estimatedConversions > 0 ? Number((simBudget / estimatedConversions).toFixed(2)) : 0;
  
  // Total cost is adspend + retainer if in agency mode
  const totalInvestment = simBudget + (isAgency ? simRetainer : 0);
  const projectedRevenue = estimatedConversions * simLtv;
  const grossProfit = projectedRevenue - totalInvestment;
  const computedRoi = totalInvestment > 0 ? Math.round((grossProfit / totalInvestment) * 100) : 0;

  // Reset simulator
  const handleReset = () => {
    setSimBudget(initialBudget);
    setSimCpc(1.25);
    setSimConvRate(2.5);
    setSimLtv(180);
    setSimRetainer(1200);
  };

  // Simulated daily trends for visual visualization
  const dailyData = [
    { day: 'Mon', clicks: Math.floor(estimatedClicks * 0.12), convs: Math.floor(estimatedConversions * 0.11) },
    { day: 'Tue', clicks: Math.floor(estimatedClicks * 0.15), convs: Math.floor(estimatedConversions * 0.16) },
    { day: 'Wed', clicks: Math.floor(estimatedClicks * 0.18), convs: Math.floor(estimatedConversions * 0.17) },
    { day: 'Thu', clicks: Math.floor(estimatedClicks * 0.16), convs: Math.floor(estimatedConversions * 0.14) },
    { day: 'Fri', clicks: Math.floor(estimatedClicks * 0.22), convs: Math.floor(estimatedConversions * 0.24) },
    { day: 'Sat', clicks: Math.floor(estimatedClicks * 0.10), convs: Math.floor(estimatedConversions * 0.11) },
    { day: 'Sun', clicks: Math.floor(estimatedClicks * 0.07), convs: Math.floor(estimatedConversions * 0.07) },
  ];

  const maxClicks = Math.max(...dailyData.map(d => d.clicks), 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Step 5: Analytics & ROI Simulator</h2>
          <p className="text-sm text-slate-500 mt-1 font-semibold leading-normal">
            Real-time projection models mapping {businessName || 'your brand'} performance metrics against dynamic acquisition funnels.
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-100 uppercase tracking-wide">
          <Activity className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
          Real-Time Performance Calculator
        </div>
      </div>

      {/* Simulator Inputs and dynamic calculations */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Left Side: Parameters sliders */}
        <div className="xl:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Coins className="w-4 h-4 text-indigo-500" />
              Campaign Funnel Inputs
            </h3>
            <button
              onClick={handleReset}
              className="text-slate-400 hover:text-slate-600 text-xs font-bold flex items-center gap-1 cursor-pointer transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="space-y-5">
            {/* Slider 1: Budget */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider">
                <label htmlFor="budget-slider">Monthly Ad Spend</label>
                <span className="text-indigo-600 font-extrabold font-mono">${simBudget}</span>
              </div>
              <input
                id="budget-slider"
                type="range"
                min="100"
                max="10000"
                step="50"
                value={simBudget}
                onChange={(e) => setSimBudget(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="block text-[10px] text-slate-400">Controls the total available traffic acquisition power.</span>
            </div>

            {/* Slider 2: Cost Per Click */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider">
                <label htmlFor="cpc-slider">Average Cost per Click (CPC)</label>
                <span className="text-indigo-600 font-extrabold font-mono">${simCpc.toFixed(2)}</span>
              </div>
              <input
                id="cpc-slider"
                type="range"
                min="0.10"
                max="5.00"
                step="0.05"
                value={simCpc}
                onChange={(e) => setSimCpc(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="block text-[10px] text-slate-400">Lower CPC yields more targeted volume per dollar spent.</span>
            </div>

            {/* Slider 3: Conversion Rate */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider">
                <label htmlFor="conv-slider">Conversion Rate</label>
                <span className="text-indigo-600 font-extrabold font-mono">{simConvRate}%</span>
              </div>
              <input
                id="conv-slider"
                type="range"
                min="0.5"
                max="15.0"
                step="0.1"
                value={simConvRate}
                onChange={(e) => setSimConvRate(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="block text-[10px] text-slate-400">Percent of clicks that convert into a paying customer.</span>
            </div>

            {/* Slider 4: Customer LTV */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider">
                <label htmlFor="ltv-slider">Customer LTV (Value)</label>
                <span className="text-indigo-600 font-extrabold font-mono">${simLtv}</span>
              </div>
              <input
                id="ltv-slider"
                type="range"
                min="20"
                max="1000"
                step="5"
                value={simLtv}
                onChange={(e) => setSimLtv(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="block text-[10px] text-slate-400">Average billing value generated per client over their lifetime.</span>
            </div>

            {/* Slider 5: Agency Retainer (Only if in Agency Mode) */}
            {isAgency && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-2 pt-2 border-t border-slate-100"
              >
                <div className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <label htmlFor="retainer-slider" className="text-indigo-600 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-indigo-500" />
                    Monthly Agency Retainer
                  </label>
                  <span className="text-indigo-600 font-black font-mono">${simRetainer}</span>
                </div>
                <input
                  id="retainer-slider"
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={simRetainer}
                  onChange={(e) => setSimRetainer(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 animate-fadeIn"
                />
                <span className="block text-[10px] text-slate-400">Professional management fee loaded to net investment costs.</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Side: Generated KPIs */}
        <div className="xl:col-span-8 space-y-6">
          {/* Main KPI Ribbons */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Eye className="w-4 h-4 text-indigo-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Estimated Clicks</span>
              </div>
              <span className="block text-2xl font-black text-slate-900 font-mono">{estimatedClicks.toLocaleString()}</span>
              <span className="block text-[10px] text-indigo-600 font-bold">Volume metric at ${simCpc.toFixed(2)} CPC</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Percent className="w-4 h-4 text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Client Conversions</span>
              </div>
              <span className="block text-2xl font-black text-slate-900 font-mono">{estimatedConversions.toLocaleString()}</span>
              <span className="block text-[10px] text-emerald-600 font-bold">Estimated transactions</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
              <div className="flex items-center gap-1.5 text-slate-400">
                <DollarSign className="w-4 h-4 text-amber-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Acquisition Cost</span>
              </div>
              <span className="block text-2xl font-black text-slate-900 font-mono">${acquisitionCost}</span>
              <span className="block text-[10px] text-slate-400 font-medium">Cost per acquisition (CAC)</span>
            </div>

            <div className={`p-5 rounded-2xl border shadow-sm transition-colors space-y-1 ${
              computedRoi >= 100
                ? 'bg-emerald-500 border-emerald-600 text-white'
                : computedRoi > 0
                ? 'bg-indigo-600 border-indigo-700 text-white'
                : 'bg-rose-500 border-rose-600 text-white'
            }`}>
              <div className="flex items-center gap-1.5 text-white/80">
                <TrendingUp className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-wider">Projected ROI</span>
              </div>
              <span className="block text-3xl font-black font-mono">{computedRoi}%</span>
              <span className="block text-[10px] text-white/90 font-semibold">Net multiplier metrics</span>
            </div>
          </div>

          {/* Graphical Representation Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Weekly Simulated Traffic Distribution</h4>
                <p className="text-xs text-slate-400">Estimated click rate across active weekday segments.</p>
              </div>

              {/* Custom SVG Traffic Graph */}
              <div className="flex items-end justify-between h-40 pt-6 px-2 border-b border-slate-100">
                {dailyData.map((d, index) => {
                  const percentOfMax = (d.clicks / maxClicks) * 100;
                  return (
                    <div key={index} className="flex flex-col items-center group w-9">
                      <div className="text-[9px] font-bold text-slate-500 mb-1 opacity-0 group-hover:opacity-100 transition duration-150">
                        {d.clicks}
                      </div>
                      <div
                        className="w-5 bg-indigo-600 rounded-t-md hover:bg-indigo-700 transition-all duration-300 shadow-2xs"
                        style={{ height: `${Math.max(percentOfMax, 8)}%` }}
                      ></div>
                      <span className="text-[10px] text-slate-400 font-bold mt-2">{d.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Income Statement Breakdown */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Revenue & Profit Forecast Summary</h4>
                <p className="text-xs text-slate-400">Financial model summarizing outcomes for {businessName || 'Your Brand'}.</p>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">Total Ad Spend investment:</span>
                  <span className="font-extrabold text-slate-800 font-mono">${simBudget}</span>
                </div>
                {isAgency && (
                  <>
                    <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100">
                      <span className="text-indigo-600 font-semibold">Monthly Agency Retainer:</span>
                      <span className="font-extrabold text-indigo-600 font-mono">${simRetainer}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100">
                      <span className="text-slate-500 font-bold">Total Combined Investment:</span>
                      <span className="font-extrabold text-slate-800 font-mono">${totalInvestment}</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">Est. {isAgency ? 'Client' : 'Customer'} Conversions:</span>
                  <span className="font-extrabold text-slate-800 font-mono">{estimatedConversions}</span>
                </div>
                <div className="flex justify-between items-center text-xs pb-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">Gross Lifetime Value:</span>
                  <span className="font-extrabold text-emerald-600 font-mono">${projectedRevenue}</span>
                </div>
                <div className="flex justify-between items-center text-sm pt-1">
                  <span className="text-slate-800 font-bold">Estimated Net Profit {isAgency ? '(after Fee)' : ''}:</span>
                  <span className={`font-black font-mono ${grossProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    ${grossProfit}
                  </span>
                </div>
              </div>

              {/* Strategic CTA Advice based on ROI outcome */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] leading-relaxed text-slate-500 font-semibold mt-auto">
                {computedRoi >= 100 ? (
                  <span className="text-emerald-700">
                    🎉 Excellent! Highly positive ROI projected. We advise prioritizing budget escalations and testing Meta Paid Ads extensively to lock in early client momentum.
                  </span>
                ) : computedRoi >= 10 ? (
                  <span className="text-indigo-700">
                    📈 Stable viability. Fine-tune your Landing page layout inside Step 1 and run split copywriting headline testing to push conversion rates beyond 4%.
                  </span>
                ) : (
                  <span className="text-rose-700">
                    ⚠️ CAC risks outstripping LTV parameters. Consider raising Average Product Pricing, boosting customer retention processes, or adjusting Target average CPC rates downward.
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
