import React, { useState } from 'react';
import { Building2, Users, User, ArrowRight, Sparkles, Check, Briefcase, Globe, Workflow, ShieldCheck, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface WelcomePageProps {
  clientMode: 'company' | 'agency';
  setClientMode: (mode: 'company' | 'agency') => void;
  onEnter: () => void;
}

export default function WelcomePage({ clientMode, setClientMode, onEnter }: WelcomePageProps) {
  const [selected, setSelected] = useState<'company' | 'agency'>(clientMode);

  const handleSelect = (mode: 'company' | 'agency') => {
    setSelected(mode);
    setClientMode(mode);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4 md:p-8 font-sans selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Decorative Grid Mesh Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-70 pointer-events-none" />
      
      {/* Absolute Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-4xl bg-white border border-slate-200/80 rounded-3xl shadow-xl shadow-slate-200/50 p-6 md:p-10 relative z-10 space-y-8 overflow-hidden"
      >
        {/* Sleek Badge & Title Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100/80 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
            AI Agency In A Box
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-none">
            Choose Your <span className="text-indigo-600 bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text">Operating Mode</span>
          </h1>

          <p className="text-sm text-slate-500 font-semibold leading-relaxed">
            Welcome to the AI-driven digital acquisition workspace. Select the appropriate blueprint framework optimized either for high-growth single businesses or multi-client marketing agencies.
          </p>
        </div>

        {/* Dual Mode Selector Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Company Mode (Single Brand) */}
          <button
            onClick={() => handleSelect('company')}
            className={`text-left p-6 rounded-2xl border-2 transition-all relative cursor-pointer group flex flex-col justify-between ${
              selected === 'company'
                ? 'border-indigo-600 bg-indigo-50/20 shadow-md shadow-indigo-500/5 ring-4 ring-indigo-500/5'
                : 'border-slate-200/80 hover:border-slate-350 hover:bg-slate-50/80 bg-white'
            }`}
          >
            {/* Checked Indicator Pill */}
            {selected === 'company' && (
              <span className="absolute right-5 top-5 bg-indigo-600 text-white p-1 rounded-full flex items-center justify-center shadow-xs">
                <Check className="w-4 h-4" />
              </span>
            )}

            <div className="space-y-4">
              {/* Icon Ring */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                selected === 'company' ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200/80'
              }`}>
                <User className="w-6 h-6" />
              </div>

              {/* Title Info */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-lg text-slate-900 leading-none">Company Mode</h3>
                  <span className="text-[10px] font-bold text-slate-400 border border-slate-200 bg-slate-50 px-1.5 py-0.5 rounded tracking-wide">SINGLE BRAND</span>
                </div>
                <p className="text-xs text-slate-500 leading-normal font-medium">
                  Optimized for small-to-medium business founders, marketers, and local operators. Deep-dive into strategic positioning for a single entity.
                </p>
              </div>

              {/* Bullet Features */}
              <div className="space-y-2 border-t border-slate-150 pt-4">
                <div className="flex items-start gap-2.5 text-xs text-slate-600 font-semibold">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Interactive 30-Day strategic CMO roadmap built for your brand voice constraints.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600 font-semibold">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Custom conversion copywriters and instant newsletter creative formats.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600 font-semibold">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Single-session state preservation for rapid DIY planning and setup execution.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-slate-500">
              <span className="uppercase tracking-wider">Perfect for Founders</span>
              <span className={`flex items-center gap-1 group-hover:translate-x-0.5 transition-transform ${selected === 'company' ? 'text-indigo-600' : ''}`}>
                Select This Mode
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>

          {/* Card 2: Agency Mode (Multi-Client Portfolio) */}
          <button
            onClick={() => handleSelect('agency')}
            className={`text-left p-6 rounded-2xl border-2 transition-all relative cursor-pointer group flex flex-col justify-between ${
              selected === 'agency'
                ? 'border-indigo-600 bg-indigo-50/20 shadow-md shadow-indigo-500/5 ring-4 ring-indigo-500/5'
                : 'border-slate-200/80 hover:border-slate-350 hover:bg-slate-50/80 bg-white'
            }`}
          >
            {/* Checked Indicator Pill */}
            {selected === 'agency' && (
              <span className="absolute right-5 top-5 bg-indigo-600 text-white p-1 rounded-full flex items-center justify-center shadow-xs">
                <Check className="w-4 h-4" />
              </span>
            )}

            <div className="space-y-4">
              {/* Icon Ring */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                selected === 'agency' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/10' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200/80'
              }`}>
                <Users className="w-6 h-6" />
              </div>

              {/* Title Info */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-lg text-slate-900 leading-none">Agency Mode</h3>
                  <span className="text-[10px] font-black text-indigo-600 border border-indigo-100 bg-indigo-50 px-1.5 py-0.5 rounded tracking-wide">PORTFOLIO HUB</span>
                </div>
                <p className="text-xs text-slate-500 leading-normal font-medium">
                  Engineered for agency founders, freelancers, and growth consultants who manage multiple business clients simultaneously under one central dashboard.
                </p>
              </div>

              {/* Bullet Features */}
              <div className="space-y-2 border-t border-slate-150 pt-4">
                <div className="flex items-start gap-2.5 text-xs text-slate-600 font-semibold">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Dynamic profile switcher with unique localStorage databases for every client.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600 font-semibold">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>Centralized management dropdowns with rapid brand addition templates.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600 font-semibold">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>A/B traffic projection parameters compared across client brand portfolios.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-slate-400">
              <span className="uppercase tracking-wider">Perfect for Freelancers</span>
              <span className={`flex items-center gap-1 group-hover:translate-x-0.5 transition-transform ${selected === 'agency' ? 'text-indigo-600 font-extrabold' : ''}`}>
                Select This Mode
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        </div>

        {/* Dynamic Mode Explanatory Highlight */}
        <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl text-xs font-semibold text-slate-600 leading-relaxed flex gap-3 items-center">
          <Workflow className="w-5 h-5 text-indigo-600 shrink-0" />
          <span>
            {selected === 'company' ? (
              <>
                <strong>Active Selection Details:</strong> You are launching a streamlined profile tailored for <strong>Artisan Sourdough Bakery</strong>. All strategy recommendations, content creators, and acquisition calendars will focus on maximizing local bakery pre-orders.
              </>
            ) : (
              <>
                <strong>Active Selection Details:</strong> You are deploying a multi-client growth portal loaded with <strong>independent profiles</strong>. You can switch between profiles, onboard new clients on-the-fly, and save files separately!
              </>
            )}
          </span>
        </div>

        {/* Master CTA to Enter the app */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-900 p-5 rounded-2xl gap-4 text-white relative overflow-hidden">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-black text-white flex items-center justify-center sm:justify-start gap-1.5 uppercase tracking-wide">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              Environment Deployable
            </h4>
            <p className="text-xs text-slate-400 font-semibold">Ready to pre-render strategic frameworks with your selected parameters.</p>
          </div>

          <button
            onClick={onEnter}
            className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-98 text-white rounded-xl font-bold text-sm tracking-wide shadow-md flex justify-center items-center gap-2 cursor-pointer transition-all"
            style={{ minHeight: '44px' }}
          >
            <span>Launch {selected === 'company' ? 'Single Brand Workspace' : 'Agency Portfolio Hub'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
