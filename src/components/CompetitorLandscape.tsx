import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Crosshair, ArrowLeft, ArrowRight, Sparkles, Globe, Search } from 'lucide-react';
import { CompetitorLandscapeData, BusinessDiscoveryData } from '../types';

interface CompetitorLandscapeProps {
  data: CompetitorLandscapeData;
  onChange: (newData: Partial<CompetitorLandscapeData>) => void;
  discoveryData?: BusinessDiscoveryData;
  websiteUrl?: string;
  onNext: () => void;
  onPrev: () => void;
}

export default function CompetitorLandscape({
  data,
  onChange,
  discoveryData,
  websiteUrl,
  onNext,
  onPrev
}: CompetitorLandscapeProps) {
  const [isResearching, setIsResearching] = useState(false);
  const [researchError, setResearchError] = useState<string | null>(null);
  const [researchSuccess, setResearchSuccess] = useState(false);

  const handleAIResearch = async () => {
    if (!discoveryData?.businessName) {
      setResearchError("Please return to Step 1 and supply your Business Name to run competitor research.");
      return;
    }

    setIsResearching(true);
    setResearchError(null);
    setResearchSuccess(false);

    try {
      const res = await fetch('/api/research-competitors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          businessName: discoveryData.businessName,
          websiteUrl: websiteUrl || '',
          productsServices: discoveryData.productsServices || [],
          targetAudienceDemographics: discoveryData.targetAudienceDemographics || '',
          usp: discoveryData.usp || ''
        })
      });

      if (!res.ok) {
        throw new Error("Google Search could not locate automatic competitor profiles. Please type manually.");
      }

      const prefillData = await res.json();
      if (prefillData && Array.isArray(prefillData.competitors)) {
        const urls = ['', '', ''];
        let analysisText = 'From Google Search & AI market analysis:\n';

        prefillData.competitors.forEach((comp: any, index: number) => {
          if (index < 3) {
            urls[index] = comp.website || '';
            analysisText += `• ${comp.name || 'Competitor'}: ${comp.whatTheyDoBetter || 'Offers alternative services with customizable options.'}\n`;
          }
        });

        onChange({
          competitorUrls: urls,
          competitorsBetterText: analysisText.trim()
        });

        setResearchSuccess(true);
        setTimeout(() => setResearchSuccess(false), 5000);
      } else {
        throw new Error("We received unexpected competitor data format. Please try again or key in manually.");
      }
    } catch (err: any) {
      console.error(err);
      setResearchError(err.message || 'Error occurred during online research.');
    } finally {
      setIsResearching(false);
    }
  };

  const handleCompetitorUrlChange = (index: number, value: string) => {
    const urls = [...data.competitorUrls];
    urls[index] = value;
    onChange({ competitorUrls: urls });
  };

  const isValid = data.competitorsBetterText.trim().length >= 10;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.99 }}
      className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/50 p-6 md:p-10 space-y-8 max-w-2xl mx-auto"
    >
      {/* Target Intro */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-bold leading-none">
          <Crosshair className="w-3.5 h-3.5" />
          <span>Step 4 of 5</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Competitor Landscape</h2>
        <p className="text-slate-500 text-sm">
          Understanding your peers helps us target gaps they have left entirely open. Enter links for up to 3 direct competitors.
        </p>
      </div>

      {/* AI Competitor Research Option Card */}
      <div className="p-5 bg-gradient-to-br from-indigo-50/60 to-purple-50/40 border border-indigo-100/80 rounded-2xl space-y-3 relative overflow-hidden shadow-xs">
        <div className="absolute right-0 top-0 -translate-y-4 translate-x-4 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-600/10 shrink-0">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-950 uppercase tracking-wider">AI Competitor Research (Recommended)</h3>
              <p className="text-[11px] text-slate-500 font-semibold leading-relaxed mt-0.5">
                Utilize real Google Search grounding to scan live web directories and automatically locate actual competitors matching your profile.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleAIResearch}
            disabled={isResearching || !discoveryData?.businessName}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold transition duration-150 flex items-center justify-center gap-2 cursor-pointer select-none border shadow-xs ${
              discoveryData?.businessName
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-700 shadow-indigo-600/10'
                : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
            }`}
            style={{ minHeight: '44px' }}
          >
            {isResearching ? (
              <>
                <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                <span>Generating live Google Search query & auditing competitors...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300 animate-pulse" />
                <span>Search & Discover Online Competitors</span>
              </>
            )}
          </button>
        </div>

        {researchError && (
          <p className="text-[11px] font-semibold text-rose-600 animate-fadeIn">{researchError}</p>
        )}

        {researchSuccess && (
          <p className="text-[11px] font-semibold text-emerald-650 animate-fadeIn flex items-center gap-1">
            <span>✨ Automatically located 3 real competitor URLs and analyzed their digital edge below!</span>
          </p>
        )}
      </div>

      <div className="space-y-6">
        
        {/* Row 1: Competitor link inputs */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Competitor Websites (Up to 3)
            </label>
            <span className="text-[10px] text-slate-400 font-semibold italic">Optional but highly recommended</span>
          </div>

          <div className="space-y-3">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 font-mono w-6">#{idx + 1}</span>
                <input
                  type="url"
                  id={`competitor-url-${idx}`}
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-250 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition text-xs font-semibold"
                  placeholder={`e.g. ${idx === 0 ? 'https://www.beakersbakery.com' : idx === 1 ? 'https://www.crustandcrumb.lk' : 'https://www.woodovenloaves.com'}`}
                  value={data.competitorUrls[idx] || ''}
                  onChange={(e) => handleCompetitorUrlChange(idx, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: What do they do better? */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="competitors-better" className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
              What do you think they do better than your business? <span className="text-rose-500">*</span>
            </label>
            <span className="text-[10px] text-rose-600 font-bold uppercase tracking-wider">Min. 10 chars</span>
          </div>
          
          <textarea
            id="competitors-better"
            rows={5}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition resize-none leading-relaxed text-sm"
            placeholder="e.g. They have a faster, more automated online pre-order system with instant SMS updates, and they publish reels daily showcasing warm crust browning which gets viral engagement."
            value={data.competitorsBetterText}
            onChange={(e) => onChange({ competitorsBetterText: e.target.value })}
          />
          <p className="text-[10px] text-slate-400 font-medium">
            Be as transparent as possible! We use this descriptive insight to engineer tactical remedies.
          </p>
        </div>

      </div>

      {/* Action panel */}
      <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
        <button
          onClick={onPrev}
          id="prev-step-4"
          className="px-5 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-50 transition cursor-pointer flex items-center gap-1.5"
          style={{ minHeight: '44px' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
          onClick={onNext}
          disabled={!isValid}
          id="next-step-4"
          className={`px-6 py-3.5 rounded-xl font-extrabold text-sm transition flex items-center gap-2 cursor-pointer ${
            isValid
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-slate-100 text-slate-450 border border-slate-200/50 cursor-not-allowed'
          }`}
          style={{ minHeight: '48px' }}
        >
          <span>Budget & Timeline</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
