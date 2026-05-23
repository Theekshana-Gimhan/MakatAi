import React, { useState } from 'react';
import { Megaphone, Check, Copy, Loader2, ArrowRight, Sparkles, AlertCircle, TrendingUp, DollarSign, Locate, UserCheck, ShieldAlert } from 'lucide-react';
import { CampaignData, SwotData, StrategyData } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface AdCampaignManagerProps {
  businessName: string;
  primaryGoal: string;
  strategyData: StrategyData | null;
  campaignData: CampaignData | null;
  setCampaignData: (val: CampaignData) => void;
  budget: string;
  setBudget: (val: string) => void;
  targetPlatform: string;
  setTargetPlatform: (val: string) => void;
}

export default function AdCampaignManager({
  businessName,
  primaryGoal,
  strategyData,
  campaignData,
  setCampaignData,
  budget,
  setBudget,
  targetPlatform,
  setTargetPlatform
}: AdCampaignManagerProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [wizardTab, setWizardTab] = useState<'ads' | 'seo' | 'social'>('ads');

  const [seoChecked, setSeoChecked] = useState<Record<string, boolean>>({
    sitemap: false,
    schemaOrgs: false,
    lcpAsset: false,
    gscVerify: false,
  });

  const [socialChecked, setSocialChecked] = useState<Record<string, boolean>>({
    brandTheme: false,
    calendarCheck: false,
    schedulerRun: false,
  });

  const budgetPresets = [
    { value: '350', label: '$350 / mo (Starter Splash)' },
    { value: '1000', label: '$1,000 / mo (Market Penetration)' },
    { value: '2500', label: '$2,500 / mo (Velocity Scale)' }
  ];

  const handleDraftCampaign = async () => {
    if (!businessName) {
      setError("Please fill in your Business Name in Step 1 first.");
      return;
    }
    if (!budget) {
      setError("Please set a monthly budget threshold.");
      return;
    }
    if (!targetPlatform) {
      setError("Please select a target platform (Google or Meta).");
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep("Reading client goal definitions...");

    const intervals = [
      setTimeout(() => setLoadingStep(`Structuring copy variations for ${targetPlatform} format constraints...`), 1500),
      setTimeout(() => setLoadingStep("Extracting high-intent keyword interest stacks..."), 3000),
      setTimeout(() => setLoadingStep("Simulating CPC performance projections..."), 4500)
    ];

    try {
      const response = await fetch("/api/campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          budget,
          targetPlatform,
          primaryGoal,
          executiveSummary: strategyData?.executiveSummary || ""
        })
      });

      intervals.forEach(clearTimeout);

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "Failed to generate campaign assets.");
      }

      const data: CampaignData = await response.json();
      setCampaignData(data);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred during campaign preparation.");
    } finally {
      intervals.forEach(clearTimeout);
      setLoading(false);
    }
  };

  const handleCopyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCopyEntireCampaign = () => {
    if (!campaignData) return;
    let text = `Ad Campaign Blueprint for ${businessName} (${targetPlatform})\n`;
    text += `Target Budget: $${budget}/mo\n\n`;
    text += `AD COPY VARIATIONS:\n\n`;
    campaignData.adVariations.forEach(v => {
      text += `[Variation #${v.variationNumber}]\n`;
      text += `Headline: ${v.headline}\n`;
      text += `Primary Text: ${v.primaryText}\n`;
      text += `Description: ${v.description}\n\n`;
    });
    text += `AUDIENCE SEGMENTATION TARGETS:\n`;
    text += `Age Range: ${campaignData.audienceTargeting.ageRange}\n`;
    text += `Locations: ${campaignData.audienceTargeting.locations.join(', ')}\n`;
    text += `Interests Stack: ${campaignData.audienceTargeting.interests.join(', ')}\n\n`;
    text += `Analysis Justification:\n${campaignData.audienceTargeting.parametersDescription}\n`;

    handleCopyText(text, 'all-campaign');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Step 4: Campaign Setup Wizard</h2>
          <p className="text-sm text-slate-500 mt-1 font-semibold leading-normal">Cross-channel workspace to deploy digital acquisition pathways including paid ads, organic channels, and search engine parameters.</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full border border-indigo-100 uppercase tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
          Triple Setup Pathways
        </div>
      </div>

      {/* Wizard Channel Selector Tabs */}
      <div className="flex border-b border-slate-200 gap-1.5 pb-0">
        <button
          onClick={() => setWizardTab('ads')}
          className={`px-4 py-2.5 font-bold text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            wizardTab === 'ads'
              ? 'border-indigo-600 text-indigo-700 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-800 font-medium'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          Paid Ads Channel
        </button>
        <button
          onClick={() => setWizardTab('seo')}
          className={`px-4 py-2.5 font-bold text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            wizardTab === 'seo'
              ? 'border-indigo-600 text-indigo-700 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-800 font-medium'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          SEO Audit & Search
        </button>
        <button
          onClick={() => setWizardTab('social')}
          className={`px-4 py-2.5 font-bold text-xs uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            wizardTab === 'social'
              ? 'border-indigo-600 text-indigo-700 font-extrabold'
              : 'border-transparent text-slate-500 hover:text-slate-800 font-medium'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          Social Content Plan
        </button>
      </div>

      {/* Conditionally Render Channels */}
      {wizardTab === 'ads' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Input Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 animate-fadeIn">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                Ad Delivery Constraints
              </h3>

              {/* Target Platform Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="targetPlatformSelect">
                  Target Paid Network
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setTargetPlatform('Meta Ads (Instagram & Facebook)')}
                    className={`py-3 px-3.5 rounded-xl text-xs font-bold border transition text-center cursor-pointer ${
                      targetPlatform.includes('Meta')
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-extrabold shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                    style={{ minHeight: '44px' }}
                  >
                    Meta Ads
                  </button>
                  <button
                    onClick={() => setTargetPlatform('Google Search & Display')}
                    className={`py-3 px-3.5 rounded-xl text-xs font-bold border transition text-center cursor-pointer ${
                      targetPlatform.includes('Google')
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-extrabold shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                    style={{ minHeight: '44px' }}
                  >
                    Google Search
                  </button>
                </div>
              </div>

              {/* Budget Input & Presets */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider" htmlFor="budgetInput">
                  Monthly Advertising Spend ($)
                </label>
                
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                  <input
                    id="budgetInput"
                    type="number"
                    placeholder="e.g. 500"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full text-sm pl-8 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 rounded-xl outline-none transition font-semibold"
                  />
                </div>

                {/* Presets */}
                <div className="flex flex-col gap-1.5 pt-1">
                  {budgetPresets.map(preset => (
                    <button
                      key={preset.value}
                      onClick={() => setBudget(preset.value)}
                      className="w-full text-left text-xs text-slate-500 hover:text-slate-800 p-2 border border-slate-150 hover:border-slate-200 rounded-lg bg-slate-50/50 flex justify-between items-center transition cursor-pointer"
                    >
                      <span className="font-semibold">{preset.label}</span>
                      <span className="text-[10px] uppercase font-bold text-indigo-500">Pick</span>
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="p-3.5 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl flex items-start gap-2.5 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                onClick={handleDraftCampaign}
                disabled={loading || !businessName}
                style={{ minHeight: '44px' }}
                className={`w-full py-3 rounded-xl font-bold text-sm tracking-wide shadow-xs active:scale-95 transition-all text-white flex justify-center items-center gap-2 cursor-pointer ${
                  loading || !businessName
                    ? 'bg-indigo-400 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 shadow-md'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Preparing Drafts...</span>
                  </>
                ) : (
                  <>
                    <Megaphone className="w-4 h-4" />
                    <span>Draft Campaign</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Section: Output Canvas */}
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
                    <Megaphone className="w-6 h-6 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-lg text-slate-800">Drafting Targeting Coordinates</h4>
                    <p className="text-sm font-medium text-slate-400 max-w-sm animate-pulse">{loadingStep}</p>
                  </div>
                </motion.div>
              ) : campaignData ? (
                <motion.div
                  key="campaign-box"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Visual Demographics Card */}
                  <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 shadow-sm space-y-4 relative">
                    <span className="absolute right-5 top-5 text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700">
                      Budget: ${budget}/mo
                    </span>
                    
                    <h4 className="text-xs font-extrabold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                      <UserCheck className="w-4 h-4" />
                      Audience Targeting Strategy
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                      <div className="p-3 bg-slate-800/40 border border-slate-800 rounded-xl space-y-1.5">
                        <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Target Age Range</span>
                        <span className="text-sm font-extrabold text-slate-100">{campaignData.audienceTargeting?.ageRange || "All"}</span>
                      </div>

                      <div className="p-3 bg-slate-800/40 border border-slate-800 rounded-xl space-y-1.5">
                        <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Locations / Geos</span>
                        <div className="flex flex-wrap gap-1">
                          {campaignData.audienceTargeting?.locations?.map((loc, idx) => (
                            <span key={idx} className="text-[10px] font-semibold text-slate-300 bg-slate-800/85 px-1.5 py-0.5 rounded border border-slate-700 whitespace-nowrap">
                              {loc}
                            </span>
                          )) || <span className="text-xs text-slate-300">Global</span>}
                        </div>
                      </div>

                      <div className="p-3 bg-slate-800/40 border border-slate-800 rounded-xl space-y-1.5">
                        <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest font-mono">Interest Stacks</span>
                        <div className="flex flex-wrap gap-1">
                          {campaignData.audienceTargeting?.interests?.map((interest, idx) => (
                            <span key={idx} className="text-[10px] font-semibold text-slate-300 bg-slate-800/85 px-1.5 py-0.5 rounded border border-slate-700 whitespace-nowrap">
                              {interest}
                            </span>
                          )) || <span className="text-xs text-slate-300">Generic Interests</span>}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800/85 font-semibold">
                      <span className="block text-[8px] font-black text-indigo-400 uppercase tracking-widest mb-1">Targeting Framework Rationalization</span>
                      <p className="text-xs font-semibold leading-relaxed text-slate-300">
                        {campaignData.audienceTargeting?.parametersDescription}
                      </p>
                    </div>
                  </div>

                  {/* Copies Stack */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Copy variations ({campaignData.adVariations?.length || 3})</span>
                    </div>

                    {campaignData.adVariations?.map(variation => (
                      <div key={variation.variationNumber} className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-2xs relative transition">
                        <div className="flex justify-between items-center mb-3.5 pb-2.5 border-b border-slate-100">
                          <span className="text-xs font-bold text-slate-800 uppercase tracking-widest bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                            Creative Variant #{variation.variationNumber}
                          </span>
                          <button
                            onClick={() => handleCopyText(`Headline: ${variation.headline}\n\nPrimary Text: ${variation.primaryText}\n\nDescription: ${variation.description}`, `ad-${variation.variationNumber}`)}
                            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer transition"
                            title="Copy Ad Variant"
                          >
                            {copiedKey === `ad-${variation.variationNumber}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Headline Offer</span>
                            <p className="text-sm font-bold text-slate-900">{variation.headline}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Primary Pitch Copy</span>
                            <p className="text-xs font-semibold text-slate-600 leading-relaxed">{variation.primaryText}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5 font-mono">Sub-Description (CTA support)</span>
                            <p className="text-xs text-slate-500">{variation.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Copy All Campaign button row */}
                  <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-100 p-4 rounded-xl border border-slate-200 gap-3">
                    <button
                      onClick={handleCopyEntireCampaign}
                      className="w-full sm:w-auto px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-xs tracking-wide shadow-xs flex justify-center items-center gap-2 cursor-pointer transition"
                      style={{ minHeight: '44px' }}
                    >
                      {copiedKey === 'all-campaign' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Entire Campaign Blueprint Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Entire Campaign Blueprint</span>
                        </>
                      )}
                    </button>
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                      Ready for Meta Power Editor / Google Adwords Manager
                    </span>
                  </div>
                </motion.div>
              ) : (
                // Empty initial illustration
                <motion.div
                  key="empty-box"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col justify-center items-center text-center space-y-5 bg-white shadow-2xs"
                >
                  <div className="bg-slate-100 p-4 rounded-2xl text-slate-400">
                    <Megaphone className="w-10 h-10 stroke-[1.5]" />
                  </div>
                  <div className="space-y-1.5 max-w-sm">
                    <h4 className="font-bold text-slate-800 text-lg">Paid Acquisition Blueprint Area</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Set up your platform delivery targets on the left side and generate highly conversion-tuned headlines, body variations and searchable demographic parameters.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {wizardTab === 'seo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left panel instructions */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                Technical SEO Milestones
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Complete these technical prerequisites inside Google Search Console (GSC) to ensure high indexing compliance for your brand.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { id: 'sitemap', label: 'Submit sitemap.xml to GSC', desc: 'Alerts search bots to discover core page URLs instantly.' },
                  { id: 'schemaOrgs', label: 'Embed LocalBusiness Schema', desc: 'Provides structured microdata payload for regional Map packs.' },
                  { id: 'lcpAsset', label: 'Compress LCP & Core Web Vitals', desc: 'Pre-renders high-fold graphics for speed score bonuses.' },
                  { id: 'gscVerify', label: 'Verify DNS property ownership', desc: 'Unlocks priority indexing and keyword performance telemetry.' }
                ].map((task) => (
                  <label key={task.id} className="flex gap-3 items-start p-2.5 bg-slate-50 hover:bg-slate-100/50 border border-slate-200 rounded-xl cursor-pointer transition select-none">
                    <input
                      type="checkbox"
                      checked={seoChecked[task.id]}
                      onChange={() => setSeoChecked(prev => ({ ...prev, [task.id]: !prev[task.id] }))}
                      className="mt-1 accent-indigo-600 rounded cursor-pointer"
                    />
                    <div>
                      <span className="block text-xs font-bold text-slate-800 leading-tight">{task.label}</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5 leading-normal">{task.desc}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel keyword dashboard */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 space-y-6 shadow-sm">
            <div className="space-y-1.5 pb-4 border-b border-slate-200">
              <span className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest font-mono">SEO Keyword Map</span>
              <h4 className="text-lg font-bold text-slate-900">Recommended Search Term Targets for {businessName || 'Your Brand'}</h4>
              <p className="text-xs text-slate-500">Targeting strategy addressing search queries optimized against {primaryGoal || "unmapped business objectives"}.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                <span className="block text-[9px] font-extrabold text-emerald-700 uppercase tracking-widest mb-1.5 font-mono">Head Term Targets</span>
                <span className="block text-sm font-extrabold text-slate-800 truncate">Buy {businessName ? businessName.split(' ')[0] : 'Artisan'} online</span>
                <p className="text-[10px] text-slate-500 leading-relaxed mt-2 font-medium">Highest query search volume, intense competition. Target on main page meta tags.</p>
              </div>

              <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl">
                <span className="block text-[9px] font-extrabold text-indigo-700 uppercase tracking-widest mb-1.5 font-mono">Middle Clusters</span>
                <span className="block text-sm font-extrabold text-slate-800 truncate">Affordable {businessName ? businessName.split(' ')[0] : 'organic'} specials</span>
                <p className="text-[10px] text-slate-500 leading-relaxed mt-2 font-medium">Highly relevant regional modifiers. Target inside product page listings.</p>
              </div>

              <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-xl">
                <span className="block text-[9px] font-extrabold text-amber-700 uppercase tracking-widest mb-1.5 font-mono">Long-Tail Queries</span>
                <span className="block text-sm font-extrabold text-slate-800 truncate">Reliable {businessName ? businessName.split(' ')[0]: 'local'} custom service</span>
                <p className="text-[10px] text-slate-500 leading-relaxed mt-2 font-medium">Lower competition, maximum conversion ratios. Target through blog answers.</p>
              </div>
            </div>

            {/* Custom On-Page Meta Suggestions */}
            <div className="bg-slate-950 text-white p-5 rounded-2xl border border-slate-800 space-y-3.5 shadow-sm">
              <h5 className="text-xs font-extrabold text-indigo-400 uppercase tracking-widest">Recommended On-Page Meta Blueprint</h5>
              <div className="space-y-3 pt-1 font-semibold">
                <div className="flex flex-col sm:flex-row gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider w-24 shrink-0 font-mono mt-1">Title Meta:</span>
                  <span className="text-xs text-slate-200 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 select-all flex-1">
                    {businessName || 'Brand'} | Specialty Solutions & Strategic Choice
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 font-semibold">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider w-24 shrink-0 font-mono mt-1">Description:</span>
                  <span className="text-xs text-slate-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 select-all flex-1 leading-relaxed font-medium">
                    Uncover top-tier services from {businessName || 'our team'}. Handcrafted to solve critical needs and satisfy customers. Certified to meet {primaryGoal || 'your business goal'}.
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider w-24 shrink-0 font-mono mt-1">H1 Header:</span>
                  <span className="text-xs font-bold text-indigo-300 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800 select-all font-mono">
                    &lt;h1&gt;Welcome to {businessName || 'our brand'}&lt;/h1&gt;
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {wizardTab === 'social' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel Posting checklist */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-500" />
                Posting Workflow Checklist
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Check off key content assets to organize structured multi-network publishing.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { id: 'brandTheme', label: 'Define social visual grid', desc: 'Secure consistent colors and custom graphics layout across profiles.' },
                  { id: 'calendarCheck', label: 'Review calendar weekly intervals', desc: 'Establish exact timings to match target audience hours.' },
                  { id: 'schedulerRun', label: 'Queue copy inside scheduling tools', desc: 'Prepare and load drafted copy vectors into buffer spaces.' }
                ].map((task) => (
                  <label key={task.id} className="flex gap-3 items-start p-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl cursor-pointer transition select-none font-semibold">
                    <input
                      type="checkbox"
                      checked={socialChecked[task.id]}
                      onChange={() => setSocialChecked(prev => ({ ...prev, [task.id]: !prev[task.id] }))}
                      className="mt-1 accent-indigo-600 rounded cursor-pointer"
                    />
                    <div>
                      <span className="block text-xs font-bold text-slate-800 leading-tight">{task.label}</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5 leading-normal font-medium">{task.desc}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel Weekly Posting calendar */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 space-y-6 shadow-sm">
            <div className="space-y-1.5 pb-4 border-b border-slate-200">
              <span className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest font-mono">Content Calendar Blueprint</span>
              <h4 className="text-lg font-bold text-slate-900">Interactive Social Publishing Cycle</h4>
              <p className="text-xs text-slate-500">Recommended 3-tier weekly theme structure for balanced authority, community education, and gentle monetization.</p>
            </div>

            <div className="space-y-4 font-semibold">
              <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                <div className="grid grid-cols-4 bg-slate-900 text-white p-3 font-bold text-xs uppercase tracking-wider font-mono">
                  <div>Weekday</div>
                  <div>Content Type</div>
                  <div>Prime Times</div>
                  <div>Core Strategy Element</div>
                </div>

                <div className="divide-y divide-slate-150 text-xs text-slate-700 font-semibold bg-white">
                  <div className="grid grid-cols-4 p-3.5 hover:bg-slate-50">
                    <div className="font-bold text-slate-900">Monday</div>
                    <div className="text-indigo-600">Educational Resource</div>
                    <div className="font-mono text-slate-500">9:15 AM (EST)</div>
                    <div className="text-slate-500 font-medium col-span-1">Explain industry shifts, show organic ingredients, build high authority.</div>
                  </div>
                  <div className="grid grid-cols-4 p-3.5 hover:bg-slate-50">
                    <div className="font-bold text-slate-900">Wednesday</div>
                    <div className="text-amber-600">Authentic Behind-Scenes</div>
                    <div className="font-mono text-slate-500">1:30 PM (EST)</div>
                    <div className="text-slate-500 font-medium col-span-1">Showcase active sourdough bakings or software templates, build community rapport.</div>
                  </div>
                  <div className="grid grid-cols-4 p-3.5 hover:bg-slate-50">
                    <div className="font-bold text-slate-900">Friday</div>
                    <div className="text-emerald-600">Acquisition CTA</div>
                    <div className="font-mono text-slate-500">4:45 PM (EST)</div>
                    <div className="text-slate-500 font-medium col-span-1 leading-normal">Pitch custom weekend event deals or software trial registrations directly.</div>
                  </div>
                </div>
              </div>

              {/* Posting Times Context Indicator */}
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-xs font-semibold text-indigo-700 flex gap-2.5 items-start">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-indigo-500" />
                <span>
                  <strong>Marketing Pro-Tip:</strong> Because your strategy targets <strong>{primaryGoal || "unspecified outcomes"}</strong>, make sure your call-to-action focuses directly on reducing friction with simple checkout or signup parameters!
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
