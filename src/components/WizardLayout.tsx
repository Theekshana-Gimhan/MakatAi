import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Sparkles, ShieldCheck, RefreshCw, LogOut } from 'lucide-react';

interface WizardLayoutProps {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onReset: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export default function WizardLayout({
  currentStep,
  totalSteps,
  onBack,
  onReset,
  onLogout,
  children
}: WizardLayoutProps) {
  // Convert 1-based step to percentage (0% to 100%)
  const progressPercentage = Math.round(((currentStep - 1) / (totalSteps - 1)) * 100);

  const stepTitles = [
    'Business Discovery',
    'Digital Audit',
    'Goal Setting',
    'Competitor Landscape',
    'Alignment'
  ];

  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col font-sans selection:bg-indigo-500 selection:text-white relative">
      {/* Absolute Decorative Glow Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Fixed Top Elegant Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 shadow-xs">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          
          {/* Back Action / Brand Indicator */}
          <div className="flex items-center gap-3">
            {currentStep >= 1 ? (
              <button
                onClick={onBack}
                id="wizard-back-button"
                className="p-2 -ml-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition duration-150 cursor-pointer flex items-center gap-1 text-xs font-bold"
                style={{ minHeight: '38px' }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/10">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-extrabold text-sm text-slate-900 tracking-tight">Discovery & Consultation</span>
              </div>
            )}
          </div>

          {/* Core Linear Progress Indicator */}
          <div className="flex-1 max-w-sm md:max-w-md flex flex-col items-center">
            <div className="flex items-center justify-between w-full text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-1">
              <span>{stepTitles[currentStep - 1]}</span>
              <span className="font-mono text-indigo-600">{progressPercentage}%</span>
            </div>
            
            {/* The actual fluid track */}
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-100">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full shadow-xs"
              />
            </div>
          </div>

          {/* Utility Reset / Mode Indicator */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={onReset}
              id="wizard-reset-button"
              className="p-2 rounded-xl text-slate-400 hover:text-indigo-650 hover:bg-slate-100 transition duration-150 cursor-pointer flex items-center gap-1 text-xs font-bold"
              title="Reset Form & Progress Cached State"
              style={{ minHeight: '38px' }}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Form</span>
            </button>

            <button
              onClick={onLogout}
              id="wizard-logout-button"
              className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50/50 transition duration-150 cursor-pointer flex items-center gap-1 text-xs font-bold"
              title="Log Out and return to Welcome Screen"
              style={{ minHeight: '38px' }}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
          
        </div>
      </header>

      {/* Main Wizard Step Slot Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 md:py-12 z-10 flex flex-col justify-center">
        {children}
      </main>

      {/* Safe Environment Footer Tag */}
      <footer className="w-full text-center py-4 border-t border-slate-200/50 text-[10px] font-semibold text-slate-400 select-none">
        <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-200/60 rounded-full shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Onboarding System Verified — Form Values Cached Locally</span>
        </div>
      </footer>
    </div>
  );
}
