import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import SetupAnalysis from './components/SetupAnalysis';
import TheStrategist from './components/TheStrategist';
import ContentCreator from './components/ContentCreator';
import AdCampaignManager from './components/AdCampaignManager';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import WelcomePage from './components/WelcomePage';
import { SwotData, StrategyData, ContentData, CampaignData, ActiveSection, ClientProfile } from './types';
import { Building2, Sparkles, CheckCircle, HelpCircle, Users, User, ArrowRight, Plus } from 'lucide-react';

export default function App() {
  // Navigation Section
  const [activeSection, setActiveSection] = useState<ActiveSection>('setup');

  // Welcome page gateway state
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    try {
      const dismissed = localStorage.getItem('ai_agency_welcome_dismissed');
      return dismissed !== 'true';
    } catch (e) {
      return true;
    }
  });

  // Single vs Multi‑Client Agency Mode Toggle
  const [clientMode, setClientMode] = useState<'company' | 'agency'>('company');

  // Multi-Client profiles persistence list
  const [clients, setClients] = useState<ClientProfile[]>(() => {
    try {
      const stored = localStorage.getItem('ai_agency_profiles');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not parse profiles:', e);
    }
    return [
      {
        id: 'sourdough-co',
        businessName: 'Artisan Sourdough Bakery',
        website: 'https://www.artisansourdough.com',
        competitors: ['Sourdough Sisters', 'Daily Crust', 'Whole Foods'],
        primaryGoal: 'Increase local weekly pre-orders by 35% through social and SEO',
        budget: '450',
        targetPlatform: 'Meta Ads (Instagram & Facebook)',
        industry: 'Consumer Service',
        brandVoice: 'Sophisticated & Caring',
        offerings: 'Gourmet wild-yeast sourdough loaves, biological croissants, and weekend pastry deliveries',
        painPoints: 'Low checkout conversion on local website and limited organic search visibility on Google Maps.',
        swotData: null,
        strategyData: null,
        contentData: null,
        campaignData: null
      }
    ];
  });

  const [activeClientId, setActiveClientId] = useState<string>('sourdough-co');

  // Active inputs states matching SetupAnalysis & outputs
  const [businessName, setBusinessName] = useState<string>('Artisan Sourdough Bakery');
  const [website, setWebsite] = useState<string>('https://www.artisansourdough.com');
  const [competitors, setCompetitors] = useState<string[]>(['Sourdough Sisters', 'Daily Crust', 'Whole Foods']);
  
  const [industry, setIndustry] = useState<string>('Consumer Service');
  const [brandVoice, setBrandVoice] = useState<string>('Sophisticated & Caring');
  const [offerings, setOfferings] = useState<string>('Gourmet wild-yeast sourdough loaves, biological croissants, and weekend pastry deliveries');
  const [painPoints, setPainPoints] = useState<string>('Low checkout conversion on local website and limited organic search visibility on Google Maps.');

  const [primaryGoal, setPrimaryGoal] = useState<string>('Increase local weekly pre-orders by 35% through social and SEO');
  const [budget, setBudget] = useState<string>('450');
  const [targetPlatform, setTargetPlatform] = useState<string>('Meta Ads (Instagram & Facebook)');

  const [swotData, setSwotData] = useState<SwotData | null>(null);
  const [strategyData, setStrategyData] = useState<StrategyData | null>(null);
  const [contentData, setContentData] = useState<ContentData | null>(null);
  const [campaignData, setCampaignData] = useState<CampaignData | null>(null);

  // Synchronize dynamic active profile to unified local states
  useEffect(() => {
    const active = clients.find(c => c.id === activeClientId);
    if (active) {
      setBusinessName(active.businessName || '');
      setWebsite(active.website || '');
      setCompetitors(active.competitors || ['']);
      setIndustry(active.industry || 'Consumer Service');
      setBrandVoice(active.brandVoice || 'Modern & Friendly');
      setOfferings(active.offerings || '');
      setPainPoints(active.painPoints || '');
      setPrimaryGoal(active.primaryGoal || '');
      setBudget(active.budget || '500');
      setTargetPlatform(active.targetPlatform || 'Meta Ads (Instagram & Facebook)');
      setSwotData(active.swotData);
      setStrategyData(active.strategyData);
      setContentData(active.contentData);
      setCampaignData(active.campaignData);
    }
  }, [activeClientId]);

  // Synchronize live changes back to clients array and save to localStorage
  useEffect(() => {
    setClients(prev => {
      const updated = prev.map(c => {
        if (c.id === activeClientId) {
          return {
            ...c,
            businessName,
            website,
            competitors,
            industry,
            brandVoice,
            offerings,
            painPoints,
            primaryGoal,
            budget,
            targetPlatform,
            swotData,
            strategyData,
            contentData,
            campaignData
          };
        }
        return c;
      });
      try {
        localStorage.setItem('ai_agency_profiles', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  }, [
    businessName,
    website,
    competitors,
    industry,
    brandVoice,
    offerings,
    painPoints,
    primaryGoal,
    budget,
    targetPlatform,
    swotData,
    strategyData,
    contentData,
    campaignData,
    activeClientId
  ]);

  // Add a new client functionality
  const handleAddNewClient = () => {
    const newId = `client-${Date.now()}`;
    const newClient: ClientProfile = {
      id: newId,
      businessName: 'Uncharted Business brand',
      website: 'https://newbrand.com',
      competitors: ['Incumbents'],
      industry: 'Consumer SaaS & Software',
      brandVoice: 'Modern & Friendly',
      offerings: 'Signature digital products and SaaS memberships',
      painPoints: 'Low traffic levels and unstable organic leads inflow',
      primaryGoal: 'Unlock 25% ARR growth patterns',
      budget: '600',
      targetPlatform: 'Google Search & Display',
      swotData: null,
      strategyData: null,
      contentData: null,
      campaignData: null
    };

    setClients(prev => [...prev, newClient]);
    setActiveClientId(newId);
    setActiveSection('setup');
  };

  const handleEnterWorkspace = () => {
    try {
      localStorage.setItem('ai_agency_welcome_dismissed', 'true');
    } catch (e) {}
    setShowWelcome(false);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('ai_agency_welcome_dismissed');
    } catch (e) {}
    setShowWelcome(true);
  };

  const getPageTitle = () => {
    switch (activeSection) {
      case 'setup':
        return 'Step 1: Onboarding Questionnaire & SWOT';
      case 'strategist':
        return 'Step 2: Roadmap Strategist';
      case 'content':
        return 'Step 3: Deliverables Copywriting Lab';
      case 'campaign':
        return 'Step 4: Cross-Channel Setup Wizard';
      case 'analytics':
        return 'Step 5: ROI and Analytics Simulator';
      default:
        return 'Dashboard Overview';
    }
  };

  if (showWelcome) {
    return (
      <WelcomePage
        clientMode={clientMode}
        setClientMode={setClientMode}
        onEnter={handleEnterWorkspace}
      />
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f8fafc] font-sans antialiased">
      {/* Sidebar navigation */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        businessName={businessName}
        clientMode={clientMode}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header Bar styled with Single vs Multi-Client Switcher */}
        <header className="h-20 shrink-0 bg-white border-b border-slate-200 px-8 flex items-center justify-between shadow-2xs">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 font-mono tracking-wider uppercase">Active Session View</span>
            <h1 className="text-base font-extrabold text-slate-800 tracking-tight">
              {getPageTitle()}
            </h1>
          </div>

          {/* Interactive Multi-Client Controller */}
          <div className="flex items-center gap-4">
            {/* Guide/Tour Onboarding trigger */}
            <button
              onClick={() => setShowWelcome(true)}
              className="px-3 py-1.5 bg-indigo-50/50 hover:bg-indigo-50 border border-indigo-100 text-indigo-700 hover:text-indigo-800 rounded-xl transition cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Open Welcome tour and Dual Mode Guide"
              style={{ minHeight: '36px' }}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse shrink-0" />
              <span>Operating Modes</span>
            </button>

            {/* Mode Switcher pill */}
            <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200 gap-1">
              <button
                onClick={() => setClientMode('company')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  clientMode === 'company'
                    ? 'bg-white text-slate-900 shadow-2xs font-extrabold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Company Mode
              </button>
              <button
                onClick={() => setClientMode('agency')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  clientMode === 'agency'
                    ? 'bg-white text-slate-900 shadow-2xs font-extrabold'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                Agency Mode
              </button>
            </div>

            {/* Conditionally Render client dropdowns if in agency mode */}
            {clientMode === 'agency' && (
              <div className="flex items-center gap-2 animate-fadeIn bg-indigo-50/50 border border-indigo-100 p-1 rounded-xl">
                <select
                  value={activeClientId}
                  onChange={(e) => setActiveClientId(e.target.value)}
                  className="bg-transparent text-xs font-bold text-indigo-800 px-3.5 py-1.5 outline-none rounded-lg cursor-pointer"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.businessName || 'Unnamed Brand'}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleAddNewClient}
                  className="bg-indigo-600 text-white p-1.5 rounded-lg hover:bg-indigo-700 transition cursor-pointer"
                  title="Add New Client Profile"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-bold text-slate-900 leading-none">agency.professional</span>
                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 mt-1 rounded uppercase tracking-wide">
                  {clientMode === 'agency' ? 'Multi-Client Mode' : 'Single Brand'}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Unified Application Viewport Container */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 max-w-[1500px] w-full mx-auto space-y-6">
          {/* Progress Indicators Breadcrumb */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <button
              onClick={() => setActiveSection('setup')}
              className={`p-3.5 rounded-2xl border transition text-left cursor-pointer ${
                activeSection === 'setup'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : swotData
                  ? 'bg-emerald-50 border-emerald-100/80 text-emerald-800 hover:bg-emerald-100/50'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Step 1</span>
                {swotData && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <span className="block text-xs font-bold mt-1">Setup & Inquiry</span>
            </button>

            <button
              onClick={() => setActiveSection('strategist')}
              className={`p-3.5 rounded-2xl border transition text-left cursor-pointer ${
                activeSection === 'strategist'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : strategyData
                  ? 'bg-emerald-50 border-emerald-100/80 text-emerald-800 hover:bg-emerald-100/50'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Step 2</span>
                {strategyData && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <span className="block text-xs font-bold mt-1">A.I. Strategist</span>
            </button>

            <button
              onClick={() => setActiveSection('content')}
              className={`p-3.5 rounded-2xl border transition text-left cursor-pointer ${
                activeSection === 'content'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : contentData
                  ? 'bg-emerald-50 border-emerald-100/80 text-emerald-800 hover:bg-emerald-100/50'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Step 3</span>
                {contentData && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <span className="block text-xs font-bold mt-1">Creative Copy Lab</span>
            </button>

            <button
              onClick={() => setActiveSection('campaign')}
              className={`p-3.5 rounded-2xl border transition text-left cursor-pointer ${
                activeSection === 'campaign'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : campaignData
                  ? 'bg-emerald-50 border-emerald-100/80 text-emerald-800 hover:bg-emerald-100/50'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Step 4</span>
                {campaignData && <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              </div>
              <span className="block text-xs font-bold mt-1">Acquisition Setup</span>
            </button>

            <button
              onClick={() => setActiveSection('analytics')}
              className={`p-3.5 rounded-2xl border transition text-left cursor-pointer ${
                activeSection === 'analytics'
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Step 5</span>
              </div>
              <span className="block text-xs font-bold mt-1">Analytics Forecast</span>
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
                industry={industry}
                setIndustry={setIndustry}
                brandVoice={brandVoice}
                setBrandVoice={setBrandVoice}
                offerings={offerings}
                setOfferings={setOfferings}
                painPoints={painPoints}
                setPainPoints={setPainPoints}
                swotData={swotData}
                setSwotData={setSwotData}
                onNext={() => setActiveSection('strategist')}
                clientMode={clientMode}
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
                clientMode={clientMode}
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

            {activeSection === 'analytics' && (
              <AnalyticsDashboard
                businessName={businessName}
                primaryGoal={primaryGoal}
                budget={budget}
                clientMode={clientMode}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
