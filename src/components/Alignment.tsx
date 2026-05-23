import React from 'react';
import { motion } from 'motion/react';
import { AlignJustify, Sparkles, Calendar, BadgeDollarSign, ArrowLeft } from 'lucide-react';
import { AlignmentData } from '../types';

interface AlignmentProps {
  data: AlignmentData;
  onChange: (newData: Partial<AlignmentData>) => void;
  onPrev: () => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export default function Alignment({
  data,
  onChange,
  onPrev,
  onGenerate,
  isGenerating
}: AlignmentProps) {

  // Helper to properly format currency values in LKR
  const formatLKR = (value: number) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const timelineOptions: { id: AlignmentData['timeline']; label: string; desc: string }[] = [
    {
      id: '30 days',
      label: '30 Days Sprint',
      desc: 'Rapid tactical launches aiming for quick conversion wins.'
    },
    {
      id: '90 days',
      label: '90 Days Horizon',
      desc: 'Quarterly framework, structured campaigns and site optimization.'
    },
    {
      id: '6 months',
      label: '6 Months Vision',
      desc: 'Comprehensive authority scaling and recurring brand loyalty.'
    }
  ];

  // Derive simple budget suggestions
  const getBudgetTierLabel = (budget: number) => {
    if (budget < 150000) return 'Micro-SME Ad spend tier';
    if (budget < 500000) return 'Standard Multi-Platform Ad spend';
    if (budget < 1200000) return 'Growth-Oriented Direct Acquisition';
    return 'Dominant Omnichannel Account';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.99 }}
      className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/50 p-6 md:p-10 space-y-8 max-w-2xl mx-auto"
    >
      {/* Target Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-bold leading-none">
          <AlignJustify className="w-3.5 h-3.5" />
          <span>Step 5 of 5</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Timeline & Budget Alignment</h2>
        <p className="text-slate-500 text-sm">
          Select your tactical timeline and ad-buy budget. The strategy output packages resources explicitly matching these limits.
        </p>
      </div>

      <div className="space-y-8">
        
        {/* Row 1: Timeline Selector Cards */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              Strategic Implementation Timeline
            </label>
            <span className="text-[10px] text-slate-400 font-semibold italic">Select one parameter</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {timelineOptions.map((opt) => {
              const isActive = data.timeline === opt.id;
              return (
                <button
                  key={opt.id}
                  id={`timeline-card-${opt.id.replace(/\s+/g, '-')}`}
                  type="button"
                  onClick={() => onChange({ timeline: opt.id })}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition flex flex-col justify-between h-30 select-none ${
                    isActive
                      ? 'border-indigo-600 bg-indigo-50/40'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <span className={`text-xs font-bold uppercase tracking-wide ${isActive ? 'text-indigo-600' : 'text-slate-800'}`}>
                    {opt.label}
                  </span>
                  <p className="text-[10px] text-slate-400 font-medium leading-normal">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Monthly Marketing Budget LKR properly formatted slider */}
        <div className="space-y-4 p-5 bg-gradient-to-br from-indigo-950/20 to-slate-50 rounded-2xl border border-indigo-100/60 shadow-2xs">
          <div className="flex justify-between items-center">
            <label htmlFor="budget-slider" className="text-xs font-black text-slate-700 uppercase tracking-widest flex items-center gap-1.5">
              <BadgeDollarSign className="w-4 h-4 text-emerald-500" />
              Monthly Consultation Marketing Budget
            </label>
            <span className="text-sm font-black text-indigo-700 font-mono tracking-tight bg-white px-3 py-1 rounded-lg border border-indigo-100">
              {formatLKR(data.monthlyBudgetLKR)}
            </span>
          </div>

          <div className="space-y-1 pt-2">
            <input
              id="budget-slider"
              type="range"
              min="50000"
              max="2000000"
              step="5000"
              value={data.monthlyBudgetLKR}
              onChange={(e) => onChange({ monthlyBudgetLKR: Number(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-hidden"
            />
            
            <div className="flex justify-between text-[10px] font-black text-slate-400 font-mono pt-1">
              <span>LKR 50K</span>
              <span>LKR 500K</span>
              <span>LKR 1.25M</span>
              <span>LKR 2.0M</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-[11px] font-semibold text-slate-500 border-t border-indigo-100/50">
            <span>Spend Tier Calibration:</span>
            <span className="font-extrabold text-indigo-600 uppercase tracking-wider">{getBudgetTierLabel(data.monthlyBudgetLKR)}</span>
          </div>
        </div>

      </div>

      {/* Massive Generating Callout Strategy */}
      <div className="pt-6 border-t border-slate-150 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <button
          onClick={onPrev}
          disabled={isGenerating}
          id="prev-step-5"
          className="w-full md:w-auto px-5 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-50 transition cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
          style={{ minHeight: '44px' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
          onClick={onGenerate}
          disabled={isGenerating}
          id="generate-strategy-btn"
          className="w-full md:flex-1 py-4 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl font-black tracking-wide text-sm shadow-xl shadow-indigo-600/20 active:scale-98 transition flex items-center justify-center gap-2 cursor-pointer relative group overflow-hidden"
          style={{ minHeight: '52px' }}
        >
          {isGenerating ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Assembling Data & Engineering Strategy...</span>
            </span>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-indigo-200 animate-pulse group-hover:rotate-12 transition" />
              <span className="uppercase tracking-widest text-xs">Generate My Strategy & Consultation</span>
            </>
          )}
        </button>

      </div>
    </motion.div>
  );
}
