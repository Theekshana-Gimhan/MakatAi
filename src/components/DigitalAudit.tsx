import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Globe, MessageSquare, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { DigitalAuditData } from '../types';

interface DigitalAuditProps {
  data: DigitalAuditData;
  onChange: (newData: Partial<DigitalAuditData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function DigitalAudit({
  data,
  onChange,
  onNext,
  onPrev
}: DigitalAuditProps) {
  const [isPrefilling, setIsPrefilling] = useState(false);
  const [prefillError, setPrefillError] = useState<string | null>(null);
  const [prefillSuccess, setPrefillSuccess] = useState(false);

  const handleScanSocialHandles = async () => {
    if (!data.websiteUrl || !data.websiteUrl.trim()) {
      setPrefillError("Please enter a valid Website URL first.");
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
        body: JSON.stringify({ url: data.websiteUrl })
      });
      if (!res.ok) {
        throw new Error("Could not extract social handles. Please verify the URL and try again.");
      }
      const prefillData = await res.json();
      if (prefillData && prefillData.socialHandles) {
        onChange({
          socialHandles: {
            facebook: prefillData.socialHandles.facebook || '',
            instagram: prefillData.socialHandles.instagram || '',
            linkedin: prefillData.socialHandles.linkedin || ''
          }
        });
        setPrefillSuccess(true);
        setTimeout(() => setPrefillSuccess(false), 5000);
      } else {
        throw new Error("No social handles structure received from the pre-fill service.");
      }
    } catch (err: any) {
      console.error(err);
      setPrefillError(err.message || "Failed to parse social media handles from this website URL.");
    } finally {
      setIsPrefilling(false);
    }
  };

  const handleRatingChange = (field: keyof DigitalAuditData['selfAssessment'], rating: number) => {
    onChange({
      selfAssessment: {
        ...data.selfAssessment,
        [field]: rating
      }
    });
  };

  const handleHandleChange = (network: keyof DigitalAuditData['socialHandles'], value: string) => {
    onChange({
      socialHandles: {
        ...data.socialHandles,
        [network]: value
      }
    });
  };

  const StarRating = ({
    label,
    value,
    onChangeRating,
    description
  }: {
    label: string;
    value: number;
    onChangeRating: (rating: number) => void;
    description: string;
  }) => {
    return (
      <div className="space-y-2 p-4 bg-slate-50/50 rounded-2xl border border-slate-150">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-sm font-bold text-slate-800">{label}</h4>
            <p className="text-[11px] text-slate-400 font-semibold">{description}</p>
          </div>
          <div className="flex gap-1" id={`rating-${label.toLowerCase().replace(/\s+/g, '-')}`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => onChangeRating(star)}
                className="p-1 text-slate-300 hover:text-amber-400 transition transform hover:scale-110 cursor-pointer"
                style={{ minWidth: '32px', minHeight: '32px' }}
              >
                <Star
                  className={`w-6 h-6 transition-colors ${
                    star <= value ? 'text-amber-500 fill-amber-500' : 'text-slate-250'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Simple URL pattern checks or simply checking if any value is defined.
  const isValid =
    data.selfAssessment.websitePerformance > 0 &&
    data.selfAssessment.contentConsistency > 0 &&
    data.selfAssessment.pastAdsSuccess > 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: 15 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -15 }}
      className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/50 p-6 md:p-10 space-y-8 max-w-2xl mx-auto"
    >
      {/* Step Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-bold leading-none">
          <Globe className="w-3.5 h-3.5" />
          <span>Step 2 of 5</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Your Digital Audit</h2>
        <p className="text-slate-500 text-sm">
          A brief audit of your active online footprints so we can calibrate positioning strategy opportunities.
        </p>
      </div>

      <div className="space-y-6">
        
        {/* Row 1: Web Presence link */}
        <div className="space-y-2">
          <label htmlFor="website-url" className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-indigo-500" />
            Website URL
          </label>
          <input
            id="website-url"
            type="url"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-indigo-500 focus:bg-white transition text-sm"
            placeholder="e.g. https://www.artisansourdough.com"
            value={data.websiteUrl}
            onChange={(e) => onChange({ websiteUrl: e.target.value })}
          />
        </div>

        {/* Row 2: Social handles */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
              Social Media Handles
            </label>
            <button
              type="button"
              onClick={handleScanSocialHandles}
              disabled={isPrefilling || !data.websiteUrl.trim()}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition duration-150 flex items-center gap-1 cursor-pointer select-none border shadow-xs ${
                data.websiteUrl.trim()
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-700 hover:shadow-indigo-600/10'
                  : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
              }`}
            >
              {isPrefilling ? (
                <>
                  <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300 animate-pulse" />
                  <span>AI Pre-fill Handles</span>
                </>
              )}
            </button>
          </div>

          {prefillError && (
            <p className="text-[11px] font-semibold text-rose-600 animate-fadeIn">{prefillError}</p>
          )}

          {prefillSuccess && (
            <p className="text-[11px] font-semibold text-emerald-650 animate-fadeIn flex items-center gap-1">
              <span>✨ AI auto-populated suggested brand handles from the website!</span>
            </p>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Facebook</span>
              <input
                type="text"
                placeholder="@artisansourdough"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-hidden focus:border-indigo-500"
                value={data.socialHandles.facebook}
                onChange={(e) => handleHandleChange('facebook', e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Instagram</span>
              <input
                type="text"
                placeholder="@sourdough_art"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-hidden focus:border-indigo-500"
                value={data.socialHandles.instagram}
                onChange={(e) => handleHandleChange('instagram', e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase">LinkedIn</span>
              <input
                type="text"
                placeholder="company/sourdough-bakery"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-hidden focus:border-indigo-500"
                value={data.socialHandles.linkedin}
                onChange={(e) => handleHandleChange('linkedin', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Row 3: Self-Assessment star ratings */}
        <div className="space-y-4">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Self-Assessment metrics <span className="text-rose-500">*</span>
            <span className="block text-[11px] text-slate-400 font-normal lowercase mt-0.5">Rate each parameter to gauge capability score.</span>
          </label>

          <StarRating
            label="Current Website Performance"
            description="Speed, mobile friendliness, ease of order/booking"
            value={data.selfAssessment.websitePerformance}
            onChangeRating={(r) => handleRatingChange('websitePerformance', r)}
          />

          <StarRating
            label="Content Consistency"
            description="Post frequency, branding fidelity across channels"
            value={data.selfAssessment.contentConsistency}
            onChangeRating={(r) => handleRatingChange('contentConsistency', r)}
          />

          <StarRating
            label="Past Paid Ads Success"
            description="Conversions or results from Meta, Google, or TikTok ads"
            value={data.selfAssessment.pastAdsSuccess}
            onChangeRating={(r) => handleRatingChange('pastAdsSuccess', r)}
          />
        </div>

      </div>

      {/* Action panel */}
      <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
        <button
          onClick={onPrev}
          id="prev-step-2"
          className="px-5 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-50 transition cursor-pointer flex items-center gap-1.5"
          style={{ minHeight: '44px' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
          onClick={onNext}
          disabled={!isValid}
          id="next-step-2"
          className={`px-6 py-3.5 rounded-xl font-extrabold text-sm transition flex items-center gap-2 cursor-pointer ${
            isValid
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-slate-100 text-slate-450 border border-slate-200/50 cursor-not-allowed'
          }`}
          style={{ minHeight: '48px' }}
        >
          <span>Goal Mapping</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
