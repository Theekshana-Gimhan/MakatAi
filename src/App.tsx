import React, { useState, useEffect } from 'react';
import { WizardState, GeneratedStrategy } from './types';
import WelcomePage from './components/WelcomePage';
import WizardLayout from './components/WizardLayout';
import BusinessDiscovery from './components/BusinessDiscovery';
import DigitalAudit from './components/DigitalAudit';
import GoalSetting from './components/GoalSetting';
import CompetitorLandscape from './components/CompetitorLandscape';
import Alignment from './components/Alignment';
import StrategyResult from './components/StrategyResult';
import { Loader2, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';

const initialWizardState: WizardState = {
  businessDiscovery: {
    businessName: '',
    missionVision: '',
    productsServices: [],
    targetAudienceDemographics: '',
    targetAudiencePainPoints: '',
    usp: ''
  },
  digitalAudit: {
    websiteUrl: '',
    socialHandles: {
      facebook: '',
      instagram: '',
      linkedin: ''
    },
    selfAssessment: {
      websitePerformance: 0,
      contentConsistency: 0,
      pastAdsSuccess: 0
    }
  },
  goalSetting: {
    shortTermGoals: [],
    longTermGoals: [],
    kpiFocus: {
      costPerLead: false,
      conversionRate: false,
      totalTraffic: false
    }
  },
  competitorLandscape: {
    competitorUrls: ['', '', ''],
    competitorsBetterText: ''
  },
  alignment: {
    timeline: '30 days',
    monthlyBudgetLKR: 250000
  }
};

export default function App() {
  // Current step state (0 to 5, where 0 is welcome screen operating mode page)
  const [currentStep, setCurrentStep] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('discovery_consultation_step');
      if (saved !== null) return Number(saved);
    } catch (e) {}
    return 0; // Starts on the Welcome Operating Mode Screen!
  });

  // Client / Operating mode state ('company' or 'agency')
  const [clientMode, setClientMode] = useState<'company' | 'agency'>(() => {
    try {
      const saved = localStorage.getItem('discovery_consultation_client_mode');
      if (saved === 'company' || saved === 'agency') return saved;
    } catch (e) {}
    return 'company';
  });

  // Save operating mode changes
  useEffect(() => {
    try {
      localStorage.setItem('discovery_consultation_client_mode', clientMode);
    } catch (e) {}
  }, [clientMode]);

  // Main cached state
  const [wizardState, setWizardState] = useState<WizardState>(() => {
    try {
      const saved = localStorage.getItem('discovery_consultation_wizard_state');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    return initialWizardState;
  });

  // Generated strategy output state
  const [generatedStrategy, setGeneratedStrategy] = useState<GeneratedStrategy | null>(() => {
    try {
      const saved = localStorage.getItem('discovery_consultation_strategy_output');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    return null;
  });

  // Loading & error statuses
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Loading animation simulation quotes
  const [loaderPhraseIdx, setLoaderPhraseIdx] = useState(0);
  const loaderPhrases = [
    'Structuring brand discovery credentials...',
    'Analyzing organic self-assessed audit vectors...',
    'Calibrating target short/long term performance priorities...',
    'Harvesting competitor landscape deficits...',
    'Formulating Sri Lankan LKR media spend allocations...',
    'Generating 30/90/180-day growth implementation timeline...',
    'Refining editorial social media pillaring outlines...',
    'Polishing expert marketing playbook recommendations...'
  ];

  // Rotate phrase during generation
  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoaderPhraseIdx((prev) => (prev + 1) % loaderPhrases.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Synchronize wizard state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('discovery_consultation_wizard_state', JSON.stringify(wizardState));
    } catch (e) {}
  }, [wizardState]);

  // Synchronize step index to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('discovery_consultation_step', String(currentStep));
    } catch (e) {}
  }, [currentStep]);

  // Synchronize strategy outputs to localStorage
  useEffect(() => {
    try {
      if (generatedStrategy) {
        localStorage.setItem('discovery_consultation_strategy_output', JSON.stringify(generatedStrategy));
      } else {
        localStorage.removeItem('discovery_consultation_strategy_output');
      }
    } catch (e) {}
  }, [generatedStrategy]);

  const handleReset = () => {
    try {
      localStorage.removeItem('discovery_consultation_wizard_state');
      localStorage.removeItem('discovery_consultation_step');
      localStorage.removeItem('discovery_consultation_strategy_output');
    } catch (e) {}
    setWizardState(initialWizardState);
    setCurrentStep(1);
    setGeneratedStrategy(null);
    setGenerationError(null);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('discovery_consultation_wizard_state');
      localStorage.removeItem('discovery_consultation_step');
      localStorage.removeItem('discovery_consultation_strategy_output');
    } catch (e) {}
    setWizardState(initialWizardState);
    setCurrentStep(0);
    setGeneratedStrategy(null);
    setGenerationError(null);
  };

  const handleGenerateStrategy = async () => {
    setIsGenerating(true);
    setGenerationError(null);
    try {
      const response = await fetch('/api/generate-strategy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(wizardState)
      });
      if (!response.ok) {
        throw new Error('Our strategy engine couldn\'t verify the payload. Please re-check inputs and try again.');
      }
      const data = await response.json();
      setGeneratedStrategy(data);
    } catch (err: any) {
      console.error(err);
      setGenerationError(err.message || 'Error occurred during strategy generation.');
    } finally {
      setIsGenerating(false);
    }
  };

  // State mutation modifiers
  const handleDiscoveryChange = (vals: Partial<typeof wizardState.businessDiscovery>) => {
    setWizardState(prev => ({
      ...prev,
      businessDiscovery: { ...prev.businessDiscovery, ...vals }
    }));
  };

  const handleAuditChange = (vals: Partial<typeof wizardState.digitalAudit>) => {
    setWizardState(prev => ({
      ...prev,
      digitalAudit: { ...prev.digitalAudit, ...vals }
    }));
  };

  const handleGoalsChange = (vals: Partial<typeof wizardState.goalSetting>) => {
    setWizardState(prev => ({
      ...prev,
      goalSetting: { ...prev.goalSetting, ...vals }
    }));
  };

  const handleCompetitorsChange = (vals: Partial<typeof wizardState.competitorLandscape>) => {
    setWizardState(prev => ({
      ...prev,
      competitorLandscape: { ...prev.competitorLandscape, ...vals }
    }));
  };

  const handleAlignmentChange = (vals: Partial<typeof wizardState.alignment>) => {
    setWizardState(prev => ({
      ...prev,
      alignment: { ...prev.alignment, ...vals }
    }));
  };

  // 1. Rendering output results screen if successfully generated
  if (generatedStrategy) {
    return (
      <div className="min-h-screen bg-slate-50 py-10 px-4">
        <StrategyResult
          strategy={generatedStrategy}
          onReset={handleReset}
          onLogout={handleLogout}
        />
      </div>
    );
  }

  // 2. Rendering Welcome operating mode selection screen if currentStep === 0
  if (currentStep === 0) {
    return (
      <WelcomePage
        clientMode={clientMode}
        setClientMode={setClientMode}
        onEnter={() => setCurrentStep(1)}
      />
    );
  }

  // 3. Rendering loader portal when generating strategics
  if (isGenerating) {
    return (
      <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center p-6 text-center select-none relative font-sans overflow-hidden">
        {/* Decorative glowing gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />

        <div className="space-y-8 max-w-lg z-10">
          <div className="relative">
            {/* Spinning ring visual */}
            <div className="mx-auto w-24 h-24 rounded-full border-4 border-slate-800 border-t-indigo-500 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-indigo-400 animate-pulse" />
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-[11px] font-black uppercase text-indigo-400 tracking-widest block">Consultation AI Active</span>
            <h2 className="text-2xl font-black text-white tracking-tight">Formulating Custom Playbook</h2>
            <p className="text-slate-400 text-sm h-12 flex items-center justify-center px-4 py-1.5 transition-all">
              {loaderPhrases[loaderPhraseIdx]}
            </p>
          </div>

          <div className="w-full bg-slate-900 border border-slate-850 p-4 rounded-2xl flex items-center gap-3">
            <Loader2 className="w-4 h-4 text-indigo-400 shrink-0 animate-spin" />
            <p className="text-[11px] font-bold text-slate-500 text-left leading-normal uppercase">
              Analyzing parameters safely. Generating detailed, professional outputs...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 4. Rendering Linear Wizard Onboarding screen step index
  return (
    <WizardLayout
      currentStep={currentStep}
      totalSteps={5}
      onBack={() => setCurrentStep(prev => Math.max(0, prev - 1))}
      onReset={handleReset}
      onLogout={handleLogout}
    >
      {/* Show generation errors if any */}
      {generationError && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-2xl flex items-start gap-3 animate-fadeIn">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wide">Strategy Compilation Failed</p>
            <p className="text-xs">{generationError}</p>
          </div>
        </div>
      )}

      {/* Switch Case Step Engine */}
      {(() => {
        switch (currentStep) {
          case 1:
            return (
              <BusinessDiscovery
                data={wizardState.businessDiscovery}
                onChange={handleDiscoveryChange}
                websiteUrl={wizardState.digitalAudit.websiteUrl}
                onWebsiteChange={(url) => handleAuditChange({ websiteUrl: url })}
                onPrefillComplete={(prefillData) => {
                  if (prefillData && prefillData.socialHandles) {
                    handleAuditChange({
                      socialHandles: prefillData.socialHandles
                    });
                  }
                }}
                onNext={() => setCurrentStep(2)}
                onPrev={() => setCurrentStep(0)}
              />
            );
          case 2:
            return (
              <DigitalAudit
                data={wizardState.digitalAudit}
                onChange={handleAuditChange}
                onNext={() => setCurrentStep(3)}
                onPrev={() => setCurrentStep(1)}
              />
            );
          case 3:
            return (
              <GoalSetting
                data={wizardState.goalSetting}
                onChange={handleGoalsChange}
                onNext={() => setCurrentStep(4)}
                onPrev={() => setCurrentStep(2)}
              />
            );
          case 4:
            return (
              <CompetitorLandscape
                data={wizardState.competitorLandscape}
                onChange={handleCompetitorsChange}
                discoveryData={wizardState.businessDiscovery}
                websiteUrl={wizardState.digitalAudit.websiteUrl}
                onNext={() => setCurrentStep(5)}
                onPrev={() => setCurrentStep(3)}
              />
            );
          case 5:
            return (
              <Alignment
                data={wizardState.alignment}
                onChange={handleAlignmentChange}
                onPrev={() => setCurrentStep(4)}
                onGenerate={handleGenerateStrategy}
                isGenerating={isGenerating}
              />
            );
          default:
            return null;
        }
      })()}
    </WizardLayout>
  );
}
