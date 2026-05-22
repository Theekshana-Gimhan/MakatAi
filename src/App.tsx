import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import SetupAnalysis from './components/SetupAnalysis';
import TheStrategist from './components/TheStrategist';
import ContentCreator from './components/ContentCreator';
import AdCampaignManager from './components/AdCampaignManager';
import { SwotData, StrategyData, ContentData, CampaignData, ActiveSection } from './types';
import { Building2, Sparkles, CheckCircle, HelpCircle } from 'lucide-react';

export default function App() {
  // Global States
  const [activeSection, setActiveSection] = useState<ActiveSection>('setup');
  const [businessName, setBusinessName] = useState<string>('');
  const [website, setWebsite] = useState<string>('');
  const [competitors, setCompetitors] = useState<string[]>(['']);
  
  const [primaryGoal, setPrimaryGoal] = useState<string>('');
  const [budget, setBudget] = useState<string>('500');
  const [targetPlatform, setTargetPlatform] = useState<string>('Meta Ads (Instagram & Facebook)');

  // AI Generated Output Cache states
  const [swotData, setSwotData] = useState<SwotData | null>(null);
  const [strategyData, setStrategyData] = useState<StrategyData | null>(null);
  const [contentData, setContentData] = useState<ContentData | null>(null);
  const [campaignData, setCampaignData] = useState<CampaignData | null>(null);

  // Load from LocalStorage if available for offline resilience
  useEffect(() => {
    try {
      const cachedBiz = localStorage.getItem('ai_agency_biz_name');
      const cachedWeb = localStorage.getItem('ai_agency_website');
      const cachedGoal = localStorage.getItem('ai_agency_goal');
      if (cachedBiz) setBusinessName(cachedBiz);
      if (cachedWeb) setWebsite(cachedWeb);
      if (cachedGoal) setPrimaryGoal(cachedGoal);
    } catch (e) {
      console.warn('LocalStorage unavailable:', e);
    }
  }, []);

  // Save specific core parameters to localStorage when changed
  useEffect(() => {
    try {
      if (businessName) localStorage.setItem('ai_agency_biz_name', businessName);
    } catch (e) {}
  }, [businessName]);

  useEffect(() => {
    try {
      if (website) localStorage.setItem('ai_agency_website', website);
    } catch (e) {}
  }, [website]);

  useEffect(() => {
    try {
      if (primaryGoal) localStorage.setItem('ai_agency_goal', primaryGoal);
    } catch (e) {}
  }, [primaryGoal]);

  const getPageTitle = () => {
    switch (activeSection) {
      case 'setup':
        return 'Brand Intelligence & Competitive SWOT';
      case 'strategist':
        return 'The AI Strategist & Week Roadmap';
      case 'content':
        return 'Deliverables Copywriting Laboratory';
      case 'campaign':
        return 'Performance Paid Campaign Architect';
      default:
        return 'Dashboard Overview';
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f8fafc] font-sans antialiased">
      {/* Sidebar navigation */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        businessName={businessName}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header Bar styled with Professional Polish */}
        <header className="h-16 shrink-0 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 font-mono tracking-wider uppercase">Active View:</span>
            <h1 className="text-base font-bold text-slate-800 tracking-tight transition duration-150">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-bold text-slate-900 leading-none">ravindugimhan3942</span>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 mt-1 rounded">SME Professional Tier</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center font-bold text-slate-600 shadow-2xs">
              R
            </div>
          </div>
        </header>

        {/* Unified Application Viewport Container */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 max-w-[1500px] w-full mx-auto space-y-6">
          {/* Progress Indicators Breadcrumb */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => setActiveSection('setup')}
              className={`p-3 rounded-xl border transition text-left cursor-pointer ${
                activeSection === 'setup'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : swotData
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-800 hover:bg-emerald-100/50'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400">Step 1</span>
                {swotData && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <span className="block text-xs font-bold mt-1">Setup & Analysis</span>
            </button>

            <button
              onClick={() => setActiveSection('strategist')}
              className={`p-3 rounded-xl border transition text-left cursor-pointer ${
                activeSection === 'strategist'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : strategyData
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-800 hover:bg-emerald-100/50'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400">Step 2</span>
                {strategyData && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <span className="block text-xs font-bold mt-1">The Strategist</span>
            </button>

            <button
              onClick={() => setActiveSection('content')}
              className={`p-3 rounded-xl border transition text-left cursor-pointer ${
                activeSection === 'content'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : contentData
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-800 hover:bg-emerald-100/50'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400">Step 3</span>
                {contentData && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <span className="block text-xs font-bold mt-1">Content Creator</span>
            </button>

            <button
              onClick={() => setActiveSection('campaign')}
              className={`p-3 rounded-xl border transition text-left cursor-pointer ${
                activeSection === 'campaign'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : campaignData
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-800 hover:bg-emerald-100/50'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400">Step 4</span>
                {campaignData && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <span className="block text-xs font-bold mt-1">Campaign Manager</span>
            </button>
          </div>

          {/* Core Route Renderer */}
          <div className="bg-slate-50/50 rounded-2xl">
            {activeSection === 'setup' && (
              <SetupAnalysis
                businessName={businessName}
                setBusinessName={setBusinessName}
                website={website}
                setWebsite={setWebsite}
                competitors={competitors}
                setCompetitors={setCompetitors}
                swotData={swotData}
                setSwotData={setSwotData}
                onNext={() => setActiveSection('strategist')}
              />
            )}

            {activeSection === 'strategist' && (
              <TheStrategist
                businessName={businessName}
                website={website}
                swotData={swotData}
                primaryGoal={primaryGoal}
                setPrimaryGoal={setPrimaryGoal}
                strategyData={strategyData}
                setStrategyData={setStrategyData}
                onNext={() => setActiveSection('content')}
              />
            )}

            {activeSection === 'content' && (
              <ContentCreator
                businessName={businessName}
                primaryGoal={primaryGoal}
                swotData={swotData}
                strategyData={strategyData}
                contentData={contentData}
                setContentData={setContentData}
                onNext={() => setActiveSection('campaign')}
              />
            )}

            {activeSection === 'campaign' && (
              <AdCampaignManager
                businessName={businessName}
                primaryGoal={primaryGoal}
                strategyData={strategyData}
                campaignData={campaignData}
                setCampaignData={setCampaignData}
                budget={budget}
                setBudget={setBudget}
                targetPlatform={targetPlatform}
                setTargetPlatform={setTargetPlatform}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
