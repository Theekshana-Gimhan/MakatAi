import React, { useState } from 'react';
import { Target, AlertCircle, Copy, Check, Loader2, Info, Plus, Trash2, ArrowRight, Sparkles, Users, User } from 'lucide-react';
import { SwotData } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface BusinessTemplate {
  name: string;
  website: string;
  competitors: string[];
  description: string;
  icon: string;
  tag: string;
  industry: string;
  brandVoice: string;
  offerings: string;
  painPoints: string;
}

const BRAND_TEMPLATES: BusinessTemplate[] = [
  {
    name: "BlueSky Organic Bakery",
    website: "https://www.blueskybakery.com",
    competitors: ["Sweet Kneads Bakery", "Le Pain Quotidien"],
    description: "Artisan bakery focused on specialty local flour and premium organic ingredients.",
    icon: "🥐",
    tag: "Local Retail",
    industry: "Local Retail",
    brandVoice: "Friendly & Warm",
    offerings: "Artisan organic sourdough, handmade vegan pastries, and custom weekend event catering",
    painPoints: "Low weekday storefront walk-ins, rising butter costs, and poor social media customer retention"
  },
  {
    name: "DocuFlow AI",
    website: "https://www.docuflow.ai",
    competitors: ["DocuSign", "Adobe Acrobat", "PandaDoc"],
    description: "B2B Document workflow platform using Gemini models to automate business contracts.",
    icon: "⚡",
    tag: "B2B SaaS",
    industry: "B2B SaaS",
    brandVoice: "Technical & Precise",
    offerings: "Next-gen enterprise contract templates and AI-powered metadata tagging and extraction",
    painPoints: "Aggressive generic competitor bidding on key AdWords and highly technical product onboarding"
  },
  {
    name: "EcoFit Wellness",
    website: "https://www.ecofitwellness.com",
    competitors: ["OrangeTheory Fitness", "Equinox", "Peloton"],
    description: "Premium health club offering group physical coaching, group fitness, and nutrition plans.",
    icon: "🧘",
    tag: "Consumer Service",
    industry: "Consumer Service",
    brandVoice: "Bold & Witty",
    offerings: "Small-class functional high-intensity training paired with personalized weekly macro meal planning",
    painPoints: "Low Facebook ads landing page conversion rate and elevated summer membership attrition"
  },
  {
    name: "LuxeGlow Cosmetics",
    website: "https://www.luxeglow.co",
    competitors: ["Glossier", "Sephora Collection", "Fenty Beauty"],
    description: "Direct-to-consumer clean organic cosmetics and beauty brand selling worldwide.",
    icon: "🛍️",
    tag: "E-Commerce",
    industry: "E-Commerce",
    brandVoice: "Elegant & Aesthetic",
    offerings: "Dermatologist-tested certified vegan facial serums and organic highlights in recyclable packaging",
    painPoints: "Ineffective Instagram influencer matching and high cart abandonment rates of first-time site visitors"
  }
];

interface SetupAnalysisProps {
  businessName: string;
  setBusinessName: (val: string) => void;
  website: string;
  setWebsite: (val: string) => void;
  competitors: string[];
  setCompetitors: (val: string[]) => void;
  
  // Discovery Questionnaire
  industry: string;
  setIndustry: (val: string) => void;
  brandVoice: string;
  setBrandVoice: (val: string) => void;
  offerings: string;
  setOfferings: (val: string) => void;
  painPoints: string;
  setPainPoints: (val: string) => void;

  swotData: SwotData | null;
  setSwotData: (val: SwotData) => void;
  onNext: () => void;
  clientMode?: 'company' | 'agency';
}

export default function SetupAnalysis({
  businessName,
  setBusinessName,
  website,
  setWebsite,
  competitors,
  setCompetitors,

  industry,
  setIndustry,
  brandVoice,
  setBrandVoice,
  offerings,
  setOfferings,
  painPoints,
  setPainPoints,

  swotData,
  setSwotData,
  onNext,
  clientMode = 'company'
}: SetupAnalysisProps) {
  const isAgency = clientMode === 'agency';
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState('');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  // Competitor state helper
  const handleCompetitorChange = (index: number, value: string) => {
    const updated = [...competitors];
    updated[index] = value;
    setCompetitors(updated);
  };

  const handleAddCompetitor = () => {
    if (competitors.length < 3) {
      setCompetitors([...competitors, '']);
    }
  };

  const handleRemoveCompetitor = (index: number) => {
    const updated = competitors.filter((_, i) => i !== index);
    setCompetitors(updated.length > 0 ? updated : ['']);
  };

  const handleGenerateSwot = async () => {
    if (!businessName.trim()) {
      setError("Please fill in your Business Name to analyze.");
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep("Connecting to audit engine...");

    // Stagger loading messages for SaaS aesthetic
    const intervals = [
      setTimeout(() => setLoadingStep("Extracting website details & meta context..."), 1200),
      setTimeout(() => setLoadingStep("Analyzing competitive landscapes..."), 2600),
      setTimeout(() => setLoadingStep("Synthesizing strengths & weaknesses..."), 4200),
      setTimeout(() => setLoadingStep("Formulating strategic threats and opportunities..."), 5800)
    ];

    try {
      const response = await fetch("/api/swot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          website,
          competitors: competitors.filter(c => c.trim()),
          industry,
          brandVoice,
          offerings,
          painPoints
        })
      });

      intervals.forEach(clearTimeout);

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "Failed to generate SWOT analysis.");
      }

      const data: SwotData = await response.json();
      setSwotData(data);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred during SWOT generation. Please try again.");
    } finally {
      intervals.forEach(clearTimeout);
      setLoading(false);
    }
  };

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(label);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleCopyEntireSwot = () => {
    if (!swotData) return;
    const formattedText = `SWOT Analysis for ${businessName} (URL: ${website || 'N/A'})\n
STRENGTHS:
${swotData.strengths.map(s => `- ${s}`).join('\n')}

WEAKNESSES:
${swotData.weaknesses.map(w => `- ${w}`).join('\n')}

OPPORTUNITIES:
${swotData.opportunities.map(o => `- ${o}`).join('\n')}

THREATS:
${swotData.threats.map(t => `- ${t}`).join('\n')}

ANALYST COMPETITIVE BRIEF:
${swotData.competitorBrief}
    `;
    handleCopyText(formattedText, 'SWOT (All)');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {isAgency ? 'Step 1: Client Account Onboarding & SWOT' : 'Step 1: Brand Setup & Competitive SWOT'}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {isAgency 
              ? `Formulating positions & competitor landscapes for active client: ${businessName || 'Selected Brand'}.` 
              : 'Provide your business metrics to audit your position against top industry competitors.'}
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-100">
          <Info className="w-3.5 h-3.5" />
          Powered by Gemini 3.5-Flash
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Setup Forms */}
        <div className="lg:col-span-4 space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          {isAgency ? (
            <div className="flex items-center gap-2 p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-800">
              <Users className="w-4 h-4 text-indigo-600 shrink-0" />
              <div className="text-[11px] font-bold uppercase tracking-wider leading-none">
                <span>Multi-Client Agency Account</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700">
              <User className="w-4 h-4 text-slate-500 shrink-0" />
              <div className="text-[11px] font-bold uppercase tracking-wider leading-none">
                <span>Single-Brand Workspace</span>
              </div>
            </div>
          )}

          {/* Dynamic Onboarding Completeness Meter */}
          {(() => {
            let score = 0;
            if (businessName.trim()) score += 25;
            if (competitors.some(c => c.trim())) score += 25;
            if (industry.trim() && brandVoice.trim()) score += 25;
            if (swotData) score += 25;
            
            return (
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-700 uppercase tracking-widest">Onboarding Progress</span>
                  <span className="font-bold text-indigo-600 font-mono">{score}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200/75 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 transition-all duration-500 rounded-full" 
                    style={{ width: `${score}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-500 font-medium leading-normal">
                  {score === 0 && "👋 Enter your business name to kick off onboarding!"}
                  {score === 25 && "🔍 Add competitors or click a quick-fill brand preset below!"}
                  {score === 50 && "✍️ Fill out the Section C Discovery Questionnaire to personalize marketing!"}
                  {score === 75 && "🎯 Section setup complete. Trigger SWOT Analysis below!"}
                  {score === 100 && "💪 Elite SWOT analysis prepped. Proceed to Step 2!"}
                </p>
              </div>
            );
          })()}

          {/* Quick-select Brand Preset */}
          <div className="bg-[#f8fafc] border border-slate-200 p-4 rounded-xl space-y-2">
            <p className="text-[10px] font-extrabold text-[#475569] uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 fill-indigo-100 animate-pulse" />
              Try a Brand Preset
            </p>
            <p className="text-[11px] text-slate-500 leading-normal">
              Pick an industry vector to instantly fill key parameters and try the strategist workspace!
            </p>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {BRAND_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.name}
                  type="button"
                  onClick={() => {
                    setBusinessName(tpl.name);
                    setWebsite(tpl.website);
                    setCompetitors(tpl.competitors);
                    setIndustry(tpl.industry);
                    setBrandVoice(tpl.brandVoice);
                    setOfferings(tpl.offerings);
                    setPainPoints(tpl.painPoints);
                  }}
                  className={`px-2 py-1.5 text-left rounded-lg text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                    businessName === tpl.name
                      ? "bg-indigo-600 border-indigo-600 text-white shadow-xs"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <span className="text-base shrink-0 leading-none">{tpl.icon}</span>
                  <span className="truncate block leading-tight">{tpl.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="flex items-center justify-center bg-slate-100 text-slate-600 rounded-full w-6 h-6 text-xs">A</span>
              Your business core info
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="business-nameInput">
                  Business Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="business-nameInput"
                  type="text"
                  placeholder="e.g. BlueSky Organic Bakery"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition"
                  maxLength={100}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="websiteInput">
                  Business Website URL
                </label>
                <input
                  id="websiteInput"
                  type="url"
                  placeholder="e.g. www.blueskybakery.com"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition"
                  maxLength={150}
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span className="flex items-center justify-center bg-slate-100 text-slate-600 rounded-full w-6 h-6 text-xs">B</span>
                Key Competitors
              </h3>
              {competitors.length < 3 && (
                <button
                  onClick={handleAddCompetitor}
                  className="text-indigo-600 hover:text-indigo-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              )}
            </div>
            
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">Enter competitor names or websites so the AI can build a direct SWOT comparison.</p>

            <div className="space-y-3">
              {competitors.map((comp, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <div className="text-xs font-bold text-slate-400 shrink-0 w-4">#{idx + 1}</div>
                  <input
                    type="text"
                    placeholder="e.g. www.sweetkneadsbakery.com"
                    value={comp}
                    onChange={(e) => handleCompetitorChange(idx, e.target.value)}
                    className="flex-1 text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition"
                    maxLength={120}
                  />
                  {competitors.length > 1 && (
                    <button
                      onClick={() => handleRemoveCompetitor(idx)}
                      className="text-slate-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-slate-50 transition cursor-pointer"
                      title="Remove competitor"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section C: Discovery Questionnaire */}
          <div className="pt-4 border-t border-slate-100 space-y-3.5">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="flex items-center justify-center bg-slate-100 text-slate-600 rounded-full w-6 h-6 text-xs">C</span>
              Discovery Questionnaire
            </h3>
            <p className="text-xs text-slate-400 leading-normal">
              Self-guided discovery profile to customize SWOT algorithms, week plans, and copy drafts.
            </p>

            <div className="space-y-4">
              {/* Industry Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="industry-select">
                  Industry Sector
                </label>
                <select
                  id="industry-select"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full text-sm px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition text-slate-700 font-semibold cursor-pointer"
                >
                  <option value="">Select Vertical...</option>
                  <option value="Local Retail">Local Retail / Shop</option>
                  <option value="B2B SaaS">B2B SaaS / Product</option>
                  <option value="Consumer Service">Consumer Service</option>
                  <option value="E-Commerce">E-Commerce Brand</option>
                  <option value="Healthcare & Wellness">Healthcare & Wellness</option>
                </select>
              </div>

              {/* Brand Voice Select */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="brandVoice-select">
                  Brand Tone & Voice Style
                </label>
                <select
                  id="brandVoice-select"
                  value={brandVoice}
                  onChange={(e) => setBrandVoice(e.target.value)}
                  className="w-full text-sm px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition text-slate-700 font-semibold cursor-pointer"
                >
                  <option value="">Select Voice Style...</option>
                  <option value="Friendly & Warm">Friendly & Warm</option>
                  <option value="Technical & Precise">Technical & Precise</option>
                  <option value="Bold & Witty">Bold & Witty</option>
                  <option value="Elegant & Aesthetic">Elegant & Aesthetic</option>
                </select>
              </div>

              {/* Offerings Statement */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="offerings-textarea">
                  Core Offerings & Niche focus
                </label>
                <textarea
                  id="offerings-textarea"
                  placeholder="e.g. sourdough bread using local grains, LLM integrations..."
                  value={offerings}
                  onChange={(e) => setOfferings(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition h-16 resize-none font-medium leading-relaxed"
                />
              </div>

              {/* Business Pain Points */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5" htmlFor="painPoints-textarea">
                  Active Business Pain Points
                </label>
                <textarea
                  id="painPoints-textarea"
                  placeholder="e.g. zero weekday retention, $2 Google CPC leads..."
                  value={painPoints}
                  onChange={(e) => setPainPoints(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition h-16 resize-none font-medium leading-relaxed"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="p-3.5 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl flex items-start gap-2.5 text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            onClick={handleGenerateSwot}
            disabled={loading || !businessName.trim()}
            className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-sm shadow-indigo-600/10 active:scale-95 transition-all text-white flex justify-center items-center gap-2 cursor-pointer ${
              loading || !businessName.trim()
                ? 'bg-indigo-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-md'
            }`}
            style={{ minHeight: '44px' }}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Auditing...</span>
              </>
            ) : (
              <>
                <Target className="w-4 h-4" />
                <span>Generate SWOT Analysis</span>
              </>
            )}
          </button>
        </div>

        {/* Right Side: Showcase SWOT Result */}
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
                  <Target className="w-6 h-6 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-lg text-slate-800">Generating Expert Analysis</h4>
                  <p className="text-sm font-medium text-slate-400 max-w-sm animate-pulse">{loadingStep}</p>
                </div>
              </motion.div>
            ) : swotData ? (
              <motion.div
                key="swot-box"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* SWOT GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Strengths */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs relative hover:shadow-sm transition">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                        <h4 className="font-bold text-sm uppercase tracking-wider text-slate-800">Strengths (Internal)</h4>
                      </div>
                      <button
                        onClick={() => handleCopyText(swotData.strengths.join('\n'), 'Strengths')}
                        className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-50 cursor-pointer"
                        title="Copy Strengths"
                      >
                        {copiedSection === 'Strengths' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                      {swotData.strengths.map((str, i) => (
                        <li key={i} className="flex gap-2.5 items-start leading-relaxed">
                          <span className="text-emerald-500 font-bold mt-0.5">•</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Weaknesses */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs relative hover:shadow-sm transition">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                        <h4 className="font-bold text-sm uppercase tracking-wider text-slate-800">Weaknesses (Internal)</h4>
                      </div>
                      <button
                        onClick={() => handleCopyText(swotData.weaknesses.join('\n'), 'Weaknesses')}
                        className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-50 cursor-pointer"
                        title="Copy Weaknesses"
                      >
                        {copiedSection === 'Weaknesses' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                      {swotData.weaknesses.map((weak, i) => (
                        <li key={i} className="flex gap-2.5 items-start leading-relaxed">
                          <span className="text-amber-500 font-bold mt-0.5">•</span>
                          <span>{weak}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Opportunities */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs relative hover:shadow-sm transition">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full bg-indigo-500"></span>
                        <h4 className="font-bold text-sm uppercase tracking-wider text-slate-800">Opportunities (External)</h4>
                      </div>
                      <button
                        onClick={() => handleCopyText(swotData.opportunities.join('\n'), 'Opportunities')}
                        className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-50 cursor-pointer"
                        title="Copy Opportunities"
                      >
                        {copiedSection === 'Opportunities' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                      {swotData.opportunities.map((opp, i) => (
                        <li key={i} className="flex gap-2.5 items-start leading-relaxed">
                          <span className="text-indigo-500 font-bold mt-0.5">•</span>
                          <span>{opp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Threats */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs relative hover:shadow-sm transition">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                        <h4 className="font-bold text-sm uppercase tracking-wider text-slate-800">Threats (External)</h4>
                      </div>
                      <button
                        onClick={() => handleCopyText(swotData.threats.join('\n'), 'Threats')}
                        className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-50 cursor-pointer"
                        title="Copy Threats"
                      >
                        {copiedSection === 'Threats' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                      {swotData.threats.map((th, i) => (
                        <li key={i} className="flex gap-2.5 items-start leading-relaxed">
                          <span className="text-rose-500 font-bold mt-0.5">•</span>
                          <span>{th}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Analyst Brief Row */}
                <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-sm relative">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">Expert Analyst Competitive Brief</p>
                    <button
                      onClick={() => handleCopyText(swotData.competitorBrief, 'Competitor Brief')}
                      className="text-slate-400 hover:text-slate-200 p-1 rounded-md hover:bg-slate-800 cursor-pointer"
                    >
                      {copiedSection === 'Competitor Brief' ? <Check className="w-4 h-4 text-indigo-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-slate-300">
                    {swotData.competitorBrief}
                  </p>
                </div>

                {/* Action Row */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-100 p-4 rounded-xl border border-slate-200 gap-3">
                  <button
                    onClick={handleCopyEntireSwot}
                    className="w-full sm:w-auto px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-xs tracking-wide shadow-xs flex justify-center items-center gap-2 cursor-pointer transition"
                    style={{ minHeight: '44px' }}
                  >
                    {copiedSection === 'SWOT (All)' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Entire SWOT Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Entire SWOT Analysis</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={onNext}
                    className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs tracking-wide shadow-sm flex justify-center items-center gap-2 cursor-pointer transition"
                    style={{ minHeight: '44px' }}
                  >
                    <span>Proceed to Strategist</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              // Initial Prompt Placeholder
              <motion.div
                key="empty-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 border-2 border-dashed border-slate-200 rounded-[2rem] p-8 flex flex-col justify-center items-center text-center space-y-6 bg-white shadow-2xs"
              >
                <div className="bg-slate-100 p-4 rounded-2xl text-slate-400">
                  <Target className="w-10 h-10 stroke-[1.5]" />
                </div>
                <div className="space-y-1.5 max-w-lg">
                  <h4 className="font-bold text-slate-800 text-xl tracking-tight">SWOT & Competitor Radar</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Fill out your business parameters on the left, or select one of the pre-mapped demo industries below to instantly bootstrap your strategic workspace and experience the full-suite audit.
                  </p>
                </div>

                <div className="w-full max-w-2xl pt-2">
                  <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3.5 text-center">
                    Select a Brand Sector to Quick-Fill Setup
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BRAND_TEMPLATES.map((tpl) => {
                      const isSelected = businessName === tpl.name;
                      return (
                        <button
                          key={tpl.name}
                          type="button"
                          onClick={() => {
                            setBusinessName(tpl.name);
                            setWebsite(tpl.website);
                            setCompetitors(tpl.competitors);
                            setIndustry(tpl.industry);
                            setBrandVoice(tpl.brandVoice);
                            setOfferings(tpl.offerings);
                            setPainPoints(tpl.painPoints);
                          }}
                          className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex gap-3 items-start hover:scale-[1.01] hover:shadow-2xs ${
                            isSelected
                              ? "bg-indigo-50/40 border-indigo-500 ring-2 ring-indigo-500/25 shadow-xs"
                              : "bg-slate-50/50 border-slate-200 hover:bg-white hover:border-indigo-200 hover:scale-[1.01]"
                          }`}
                        >
                          <span className="text-2xl p-2 bg-white rounded-lg border border-slate-150 shadow-2xs shrink-0 flex items-center justify-center">
                            {tpl.icon}
                          </span>
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <h5 className="font-bold text-xs text-slate-800 truncate">{tpl.name}</h5>
                              <span className="text-[8px] font-extrabold px-1 bg-slate-100 text-slate-500 rounded border border-slate-200 text-[8px] tracking-wide shrink-0">
                                {tpl.tag}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 leading-normal line-clamp-2">{tpl.description}</p>
                            <p className="text-[9px] text-[#4f46e5]/90 font-mono font-bold truncate">
                              Competitors: {tpl.competitors.join(", ")}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
