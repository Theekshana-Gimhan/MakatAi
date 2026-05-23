import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Trash2, Key, Users, HelpCircle, ArrowRight, ArrowLeft, Briefcase, Globe, Sparkles } from 'lucide-react';
import { BusinessDiscoveryData } from '../types';

interface BusinessDiscoveryProps {
  data: BusinessDiscoveryData;
  onChange: (newData: Partial<BusinessDiscoveryData>) => void;
  websiteUrl: string;
  onWebsiteChange: (url: string) => void;
  onNext: () => void;
  onPrev?: () => void;
  onPrefillComplete?: (prefillData: any) => void;
}

export default function BusinessDiscovery({
  data,
  onChange,
  websiteUrl,
  onWebsiteChange,
  onNext,
  onPrev,
  onPrefillComplete
}: BusinessDiscoveryProps) {
  // Temporary input for adding products/services
  const [newProduct, setNewProduct] = useState('');
  const [isPrefilling, setIsPrefilling] = useState(false);
  const [prefillError, setPrefillError] = useState<string | null>(null);
  const [prefillSuccess, setPrefillSuccess] = useState(false);

  const handlePrefill = async () => {
    if (!websiteUrl || !websiteUrl.trim()) {
      setPrefillError("Please enter a valid website URL first.");
      return;
    }
    setIsPrefilling(true);
    setPrefillError(null);
    setPrefillSuccess(false);
    try {
      const res = await fetch('/api/prefill', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: websiteUrl })
      });
      if (!res.ok) {
        throw new Error("We couldn't analyze the website. Please check the URL & try again.");
      }
      const prefillData = await res.json();
      
      // Update fields
      onChange({
        businessName: prefillData.businessName || '',
        missionVision: prefillData.missionVision || '',
        productsServices: prefillData.productsServices || [],
        targetAudienceDemographics: prefillData.targetAudienceDemographics || '',
        targetAudiencePainPoints: prefillData.targetAudiencePainPoints || '',
        usp: prefillData.usp || ''
      });
      if (onPrefillComplete) {
        onPrefillComplete(prefillData);
      }
      setPrefillSuccess(true);
      setTimeout(() => setPrefillSuccess(false), 5000);
    } catch (err: any) {
      console.error(err);
      setPrefillError(err.message || 'Error occurred while prefilling details.');
    } finally {
      setIsPrefilling(false);
    }
  };

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.trim()) {
      onChange({
        productsServices: [...data.productsServices, newProduct.trim()]
      });
      setNewProduct('');
    }
  };

  const removeProduct = (idx: number) => {
    onChange({
      productsServices: data.productsServices.filter((_, i) => i !== idx)
    });
  };

  const isValid =
    data.businessName.trim().length > 0 &&
    data.missionVision.trim().length > 0 &&
    data.productsServices.length > 0 &&
    data.targetAudienceDemographics.trim().length > 0 &&
    data.targetAudiencePainPoints.trim().length > 0 &&
    data.usp.trim().length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/50 p-6 md:p-10 space-y-8 max-w-2xl mx-auto"
    >
      {/* Intro Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-bold leading-none">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Step 1 of 5</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Tell us about your business</h2>
        <p className="text-slate-500 text-sm">
          We begin with your core identity. Your mission, audience, offerings, and what makes you entirely irreplaceable.
        </p>
      </div>

      {/* Absolute Optional Website Onboarding Block */}
      <div className="p-5 bg-gradient-to-br from-indigo-50 to-slate-50 border border-indigo-100 rounded-2xl space-y-3.5 relative overflow-hidden shadow-xs">
        <div className="absolute right-0 top-0 -translate-y-4 translate-x-4 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-600 rounded-lg text-white">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Quick Auto-Fill (Optional)</h3>
              <p className="text-[11px] text-slate-500 font-semibold leading-none mt-0.5">Let AI auto-fill details from your website URL</p>
            </div>
          </div>
          <span className="self-start sm:self-center text-[10px] font-bold text-indigo-700 bg-indigo-100/60 px-2 py-0.5 rounded-full uppercase tracking-wider">Option</span>
        </div>

        <div className="flex gap-2">
          <input
            id="initial-website-url"
            type="url"
            className="flex-1 px-4 py-2.5 bg-white border border-slate-250/90 rounded-xl text-slate-800 placeholder:text-slate-450 focus:outline-hidden focus:border-indigo-500 text-xs font-semibold"
            placeholder="e.g. https://www.artisansourdough.com"
            value={websiteUrl}
            onChange={(e) => onWebsiteChange(e.target.value)}
          />
          <button
            type="button"
            onClick={handlePrefill}
            disabled={isPrefilling || !websiteUrl.trim()}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer select-none border shadow-xs ${
              websiteUrl.trim()
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-700 shadow-indigo-600/10'
                : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
            }`}
            style={{ minHeight: '40px' }}
          >
            {isPrefilling ? (
              <>
                <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent" />
                <span>Scanning...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300 animate-pulse animate-duration-1000" />
                <span>AI Pre-fill</span>
              </>
            )}
          </button>
        </div>

        {prefillError && (
          <p className="text-[11px] font-semibold text-rose-600 animate-fadeIn">{prefillError}</p>
        )}

        {prefillSuccess && (
          <p className="text-[11px] font-semibold text-emerald-650 animate-fadeIn flex items-center gap-1">
            <span>✨ AI auto-populated discovery parameters based on your website! Feel free to tweak them below.</span>
          </p>
        )}
      </div>

      <div className="space-y-6">
        
        {/* Row 1: Business Name */}
        <div className="space-y-2">
          <label htmlFor="business-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            What is your Business or Brand name? <span className="text-rose-500">*</span>
          </label>
          <input
            id="business-name"
            type="text"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition"
            placeholder="e.g. Artisan Sourdough Bakery"
            value={data.businessName}
            onChange={(e) => onChange({ businessName: e.target.value })}
          />
        </div>

        {/* Row 2: Mission & Vision */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="mission-vision" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Mission & Vision statement <span className="text-rose-500">*</span>
            </label>
            <span className="text-[10px] text-slate-400 font-semibold">Your long-term catalyst</span>
          </div>
          <textarea
            id="mission-vision"
            rows={3}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition resize-none leading-relaxed text-sm"
            placeholder="e.g. To bake premium, zero-preservative, wild-yeasted sourdough loaves that foster pure gastro-wellbeing in our neighborhood."
            value={data.missionVision}
            onChange={(e) => onChange({ missionVision: e.target.value })}
          />
        </div>

        {/* Row 3: Products/Services - Dynamic List Input */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Our Products or Services <span className="text-rose-500">*</span>
            <span className="block text-[11px] text-slate-400 font-normal lowercase mt-0.5">Add at least one product or service list item.</span>
          </label>
          
          <form onSubmit={addProduct} className="flex gap-2">
            <input
              type="text"
              id="new-product-input"
              className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition text-sm"
              placeholder="e.g. Rustic Loaves, Croissants, Sourdough Masterclasses"
              value={newProduct}
              onChange={(e) => setNewProduct(e.target.value)}
            />
            <button
              type="submit"
              id="add-product-button"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition font-extrabold text-xs flex items-center gap-1 cursor-pointer"
              title="Add product/service"
              style={{ minHeight: '44px' }}
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>

          {/* Current list chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            {data.productsServices.length === 0 ? (
              <span className="text-xs text-slate-400 italic">No products added yet.</span>
            ) : (
              data.productsServices.map((prod, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 bg-slate-100/80 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold animate-fadeIn"
                >
                  <span>{prod}</span>
                  <button
                    type="button"
                    onClick={() => removeProduct(idx)}
                    className="p-0.5 rounded-full hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Row 4: Target Audience (Demographics & Pain points) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-1 justify-between">
              <label htmlFor="audience-demographics" className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-indigo-500" />
                Demographics <span className="text-rose-500">*</span>
              </label>
            </div>
            <input
              id="audience-demographics"
              type="text"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition text-sm"
              placeholder="e.g. Health-conscious families, foodies 25-50"
              value={data.targetAudienceDemographics}
              onChange={(e) => onChange({ targetAudienceDemographics: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="audience-painpoints" className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
              Audience Pain Points <span className="text-rose-500">*</span>
            </label>
            <input
              id="audience-painpoints"
              type="text"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition text-sm"
              placeholder="e.g. Bloating from processed gluten, dry flavorless buns"
              value={data.targetAudiencePainPoints}
              onChange={(e) => onChange({ targetAudiencePainPoints: e.target.value })}
            />
          </div>
        </div>

        {/* Row 5: Unique Selling Proposition (USP) */}
        <div className="space-y-2">
          <div className="flex items-center gap-1 justify-between">
            <label htmlFor="usp-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
              <Key className="w-3.5 h-3.5 text-amber-500" />
              Unique Selling Proposition (USP) <span className="text-rose-500">*</span>
            </label>
            <span className="text-[10px] text-slate-400 font-semibold">What is your unfair advantage?</span>
          </div>
          <input
            id="usp-input"
            type="text"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition text-sm"
            placeholder="e.g. 100% naturally wild-leavened bakery using locally sourced heirloom grains"
            value={data.usp}
            onChange={(e) => onChange({ usp: e.target.value })}
          />
        </div>

      </div>

      {/* Steps Action Footer */}
      <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
        {onPrev ? (
          <button
            onClick={onPrev}
            id="prev-step-1"
            className="px-5 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-50 transition cursor-pointer flex items-center gap-1.5"
            style={{ minHeight: '44px' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
        ) : (
          <div />
        )}

        <button
          onClick={onNext}
          disabled={!isValid}
          id="next-step-1"
          className={`px-6 py-3.5 rounded-xl font-extrabold text-sm transition flex items-center gap-2 cursor-pointer ${
            isValid
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-slate-100 text-slate-450 border border-slate-200/50 cursor-not-allowed'
          }`}
          style={{ minHeight: '48px' }}
        >
          <span>Continue Audit</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
