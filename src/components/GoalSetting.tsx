import React from 'react';
import { motion } from 'motion/react';
import { 
  Check, 
  Target, 
  TrendingUp, 
  MapPin, 
  Award, 
  Globe2, 
  Heart, 
  ArrowLeft, 
  ArrowRight,
  ClipboardList
} from 'lucide-react';
import { GoalSettingData } from '../types';

interface GoalSettingProps {
  data: GoalSettingData;
  onChange: (newData: Partial<GoalSettingData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function GoalSetting({
  data,
  onChange,
  onNext,
  onPrev
}: GoalSettingProps) {

  const toggleShortTermGoal = (goal: string) => {
    const isSelected = data.shortTermGoals.includes(goal);
    const newGoals = isSelected 
      ? data.shortTermGoals.filter(g => g !== goal)
      : [...data.shortTermGoals, goal];
    onChange({ shortTermGoals: newGoals });
  };

  const toggleLongTermGoal = (goal: string) => {
    const isSelected = data.longTermGoals.includes(goal);
    const newGoals = isSelected 
      ? data.longTermGoals.filter(g => g !== goal)
      : [...data.longTermGoals, goal];
    onChange({ longTermGoals: newGoals });
  };

  const handleKpiToggle = (field: keyof GoalSettingData['kpiFocus']) => {
    onChange({
      kpiFocus: {
        ...data.kpiFocus,
        [field]: !data.kpiFocus[field]
      }
    });
  };

  const shortTermOptions = [
    {
      id: 'Generate Leads',
      title: 'Generate Leads',
      description: 'Acquire inquiries, sign-up forms, and contacts.',
      icon: Target,
      color: 'indigo'
    },
    {
      id: 'Boost Sales',
      title: 'Boost Sales',
      description: 'Drive immediate transactions and order value.',
      icon: TrendingUp,
      color: 'emerald'
    },
    {
      id: 'Foot Traffic',
      title: 'Foot Traffic',
      description: 'Bring physical customers directly into store seats.',
      icon: MapPin,
      color: 'rose'
    }
  ];

  const longTermOptions = [
    {
      id: 'Brand Authority',
      title: 'Brand Authority',
      description: 'Position your SME as the elite sector leader.',
      icon: Award,
      color: 'amber'
    },
    {
      id: 'Market Expansion',
      title: 'Market Expansion',
      description: 'Open new locations, segments, or audiences.',
      icon: Globe2,
      color: 'sky'
    },
    {
      id: 'Retention',
      title: 'Customer Retention',
      description: 'Nurture lifelong cohorts of returning fans.',
      icon: Heart,
      color: 'purple'
    }
  ];

  // Validation: user has chosen at least one short and long-term goal, and at least one KPI is focused
  const isValid = 
    data.shortTermGoals.length > 0 && 
    data.longTermGoals.length > 0 && 
    (data.kpiFocus.costPerLead || data.kpiFocus.conversionRate || data.kpiFocus.totalTraffic);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/50 p-6 md:p-10 space-y-8 max-w-2xl mx-auto"
    >
      {/* Intro */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-bold leading-none">
          <ClipboardList className="w-3.5 h-3.5" />
          <span>Step 3 of 5</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight text-wrap">Goal Mapping & Targets</h2>
        <p className="text-slate-500 text-sm">
          Select what goals we are targeting. Your consultation output allocates resources specifically around these KPIs.
        </p>
      </div>

      <div className="space-y-8">
        
        {/* Section 1: Short Term Goals */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Short-Term Priorities <span className="text-rose-500">*</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-semibold italic">Select one or more</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {shortTermOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = data.shortTermGoals.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  id={`goal-short-${opt.id.toLowerCase().replace(/\s+/g, '-')}`}
                  type="button"
                  onClick={() => toggleShortTermGoal(opt.id)}
                  className={`relative p-4 rounded-2xl border text-left transition duration-200 flex flex-col justify-between h-36 cursor-pointer select-none group ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/40 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <div className={`p-2 rounded-xl bg-white border ${
                      isSelected ? 'border-indigo-200 text-indigo-600' : 'border-slate-200 text-slate-600 group-hover:text-slate-800'
                    } transition`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-800">{opt.title}</h4>
                    <p className="text-[10px] text-slate-400 font-medium leading-tight line-clamp-2">{opt.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: Long Term Goals */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Long-Term Objectives <span className="text-rose-500">*</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-semibold italic">Select one or more</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {longTermOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = data.longTermGoals.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  id={`goal-long-${opt.id.toLowerCase().replace(/\s+/g, '-').replace('customer-', '')}`}
                  type="button"
                  onClick={() => toggleLongTermGoal(opt.id)}
                  className={`relative p-4 rounded-2xl border text-left transition duration-200 flex flex-col justify-between h-36 cursor-pointer select-none group ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/40 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex justify-between items-start w-full">
                    <div className={`p-2 rounded-xl bg-white border ${
                      isSelected ? 'border-indigo-200 text-indigo-600' : 'border-slate-200 text-slate-600 group-hover:text-slate-800'
                    } transition`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-800">{opt.title}</h4>
                    <p className="text-[10px] text-slate-400 font-medium leading-tight line-clamp-2">{opt.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 3: KPI checkbox focus */}
        <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-200/60 shadow-2xs">
          <h3 className="text-xs font-black text-slate-850 uppercase tracking-widest flex items-center gap-1.5">
            Key Performance Indicator (KPI) Focus <span className="text-rose-500">*</span>
          </h3>
          <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
            Which primary performance index scorecard do you want our AI model to optimize most heavily?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            
            {/* KPI 1 */}
            <label 
              htmlFor="kpi-cpl"
              className="flex items-center gap-3 px-3 py-2.5 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100/50 transition selection:bg-none select-none"
            >
              <input
                id="kpi-cpl"
                type="checkbox"
                checked={data.kpiFocus.costPerLead}
                onChange={() => handleKpiToggle('costPerLead')}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded-sm focus:ring-indigo-500 cursor-pointer"
              />
              <span className="text-xs font-bold text-slate-700">Cost Per Lead (CPL)</span>
            </label>

            {/* KPI 2 */}
            <label 
              htmlFor="kpi-cr"
              className="flex items-center gap-3 px-3 py-2.5 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100/50 transition selection:bg-none select-none"
            >
              <input
                id="kpi-cr"
                type="checkbox"
                checked={data.kpiFocus.conversionRate}
                onChange={() => handleKpiToggle('conversionRate')}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded-sm focus:ring-indigo-500 cursor-pointer"
              />
              <span className="text-xs font-bold text-slate-700">Conversion Rate</span>
            </label>

            {/* KPI 3 */}
            <label 
              htmlFor="kpi-traffic"
              className="flex items-center gap-3 px-3 py-2.5 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100/50 transition selection:bg-none select-none"
            >
              <input
                id="kpi-traffic"
                type="checkbox"
                checked={data.kpiFocus.totalTraffic}
                onChange={() => handleKpiToggle('totalTraffic')}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded-sm focus:ring-indigo-500 cursor-pointer"
              />
              <span className="text-xs font-bold text-slate-700">Total Web Traffic</span>
            </label>

          </div>
        </div>

      </div>

      {/* Action footer */}
      <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
        <button
          onClick={onPrev}
          id="prev-step-3"
          className="px-5 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:bg-slate-50 transition cursor-pointer flex items-center gap-1.5"
          style={{ minHeight: '44px' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
          onClick={onNext}
          disabled={!isValid}
          id="next-step-3"
          className={`px-6 py-3.5 rounded-xl font-extrabold text-sm transition flex items-center gap-2 cursor-pointer ${
            isValid
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/10'
              : 'bg-slate-100 text-slate-450 border border-slate-200/50 cursor-not-allowed'
          }`}
          style={{ minHeight: '48px' }}
        >
          <span>Competitor Landscape</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
