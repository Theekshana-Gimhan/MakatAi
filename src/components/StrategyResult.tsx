import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  RotateCcw, 
  Copy, 
  Check, 
  Target, 
  TrendingUp, 
  Award, 
  ShieldAlert, 
  BookOpen, 
  PieChart, 
  Flame, 
  CalendarRange, 
  MapPin, 
  Briefcase,
  LogOut
} from 'lucide-react';
import { GeneratedStrategy } from '../types';

interface StrategyResultProps {
  strategy: GeneratedStrategy;
  onReset: () => void;
  onLogout: () => void;
}

type TabType = 'brief' | 'roadmap' | 'content' | 'competitors' | 'budget';

export default function StrategyResult({
  strategy,
  onReset,
  onLogout
}: StrategyResultProps) {
  const [activeTab, setActiveTab] = useState<TabType>('brief');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    try {
      navigator.clipboard.writeText(JSON.stringify(strategy, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'brief', label: 'Brief & SWOT', icon: Briefcase },
    { id: 'roadmap', label: 'Implementation', icon: CalendarRange },
    { id: 'content', label: 'Content Lab', icon: BookOpen },
    { id: 'competitors', label: 'Competitor Playbook', icon: ShieldAlert },
    { id: 'budget', label: 'Budget & KPIs', icon: PieChart }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Visual Hub Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Consultation Generated</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Your Strategic Playbook</h2>
          <p className="text-xs text-slate-500 font-semibold">Customized blueprint calibrated to your unique SME parameters.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={copyToClipboard}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            style={{ minHeight: '38px' }}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Raw Strategy</span>
              </>
            )}
          </button>
          
          <button
            onClick={onReset}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border border-slate-200/50"
            style={{ minHeight: '38px' }}
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Consult Again</span>
          </button>

          <button
            onClick={onLogout}
            className="px-3.5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-md shadow-rose-500/10 cursor-pointer"
            style={{ minHeight: '38px' }}
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs (Top) */}
      <div className="flex overflow-x-auto pb-1 gap-1.5 scrollbar-thin scrollbar-thumb-slate-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs transition duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer select-none ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-500 hover:text-slate-800 border border-slate-200'
              }`}
              style={{ minHeight: '38px' }}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Core Dynamic Tab Content Display */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/40 p-6 md:p-8 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="space-y-6"
          >
            {/* TAB 1: BRIEF & SWOT */}
            {activeTab === 'brief' && (
              <div className="space-y-8 animate-fadeIn">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-black uppercase text-indigo-600 tracking-widest flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-indigo-500" />
                    Growth Stance Diagnosis
                  </h3>
                  <p className="text-slate-700 leading-relaxed text-sm bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    {strategy.brandBrief}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-rose-500 animate-pulse" />
                    SME SWOT Grid Matrix
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Strengths */}
                    <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100/60 shadow-2xs space-y-3">
                      <h4 className="text-xs font-black uppercase text-emerald-700 tracking-wider">Strengths (Leverage)</h4>
                      <ul className="space-y-2">
                        {strategy.swotAnalysis.strengths.map((str, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-1 p-1 bg-white border border-emerald-100/30 rounded-lg">
                            <span className="text-emerald-500 font-bold mr-1 shrink-0">✓</span>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses */}
                    <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-100/60 shadow-2xs space-y-3">
                      <h4 className="text-xs font-black uppercase text-amber-700 tracking-wider">Weaknesses (Defense)</h4>
                      <ul className="space-y-2">
                        {strategy.swotAnalysis.weaknesses.map((weak, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-1 p-1 bg-white border border-amber-100/30 rounded-lg">
                            <span className="text-amber-500 font-bold mr-1 shrink-0">⚠️</span>
                            <span>{weak}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Opportunities */}
                    <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100/60 shadow-2xs space-y-3">
                      <h4 className="text-xs font-black uppercase text-indigo-700 tracking-wider">Opportunities (Acquisition)</h4>
                      <ul className="space-y-2">
                        {strategy.swotAnalysis.opportunities.map((opp, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-1 p-1 bg-white border border-indigo-100/30 rounded-lg">
                            <span className="text-indigo-500 font-bold mr-1 shrink-0">⚡</span>
                            <span>{opp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Threats */}
                    <div className="p-5 bg-rose-50/50 rounded-2xl border border-rose-100/60 shadow-2xs space-y-3">
                      <h4 className="text-xs font-black uppercase text-rose-700 tracking-wider">Threats (External Risk)</h4>
                      <ul className="space-y-2">
                        {strategy.swotAnalysis.threats.map((thr, idx) => (
                          <li key={idx} className="text-xs text-slate-700 flex items-start gap-1 p-1 bg-white border border-rose-100/30 rounded-lg">
                            <span className="text-rose-500 font-bold mr-1 shrink-0">🛟</span>
                            <span>{thr}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: ROADMAP TIMELINE */}
            {activeTab === 'roadmap' && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xs font-black uppercase text-indigo-600 tracking-widest">Tactical Roadmap Pipeline</h3>
                  <p className="text-xs text-slate-400">Step-by-step phases aligned directly to your strategic goals.</p>
                </div>

                <div className="space-y-6 relative border-l border-slate-100 pl-4 md:pl-6 ml-2 pt-2">
                  {strategy.actionMilestones.map((milestone, idx) => (
                    <div key={idx} className="relative space-y-3 pb-2 animate-fadeIn">
                      {/* Left timeline dot indicator */}
                      <span className="absolute -left-[27px] md:-left-[35px] top-1.5 w-6 h-6 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center text-[10px] font-black font-mono text-slate-500">
                        {idx + 1}
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 font-mono">
                            {milestone.timeframe}
                          </span>
                          <h4 className="text-sm font-extrabold text-slate-900">{milestone.title}</h4>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase border text-center ${
                          milestone.priority === 'High' 
                            ? 'bg-rose-50/50 text-rose-600 border-rose-100' 
                            : milestone.priority === 'Medium'
                            ? 'bg-amber-50/50 text-amber-600 border-amber-100'
                            : 'bg-emerald-50/50 text-emerald-600 border-emerald-100'
                        }`}>
                          {milestone.priority} PRIORITY
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-150 text-xs">
                        {/* Steps */}
                        <div className="space-y-2">
                          <span className="block text-[10px] font-black uppercase text-slate-400 tracking-widest">Procedural Steps</span>
                          <ul className="space-y-1.5">
                            {milestone.steps.map((step, sIdx) => (
                              <li key={sIdx} className="text-slate-650 flex items-start gap-1 p-1 bg-white border border-slate-100 rounded-lg">
                                <span className="text-indigo-500 font-extrabold mr-1 shrink-0">•</span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Deliverables */}
                        <div className="space-y-2 border-t md:border-t-0 md:border-l border-slate-200/50 pt-2.5 md:pt-0 md:pl-4">
                          <span className="block text-[10px] font-black uppercase text-slate-400 tracking-widest">Key Deliverable Wins</span>
                          <ul className="space-y-1.5">
                            {milestone.deliverables.map((del, dIdx) => (
                              <li key={dIdx} className="text-slate-650 flex items-start gap-1 p-1 bg-indigo-50/20 border border-indigo-100/20 rounded-lg">
                                <span className="text-emerald-500 font-bold mr-1 shrink-0">✓</span>
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: CONTENT LAB */}
            {activeTab === 'content' && (
              <div className="space-y-8">
                {/* Content Pillars */}
                <div className="space-y-3">
                  <h3 className="text-xs font-black uppercase text-indigo-700 tracking-widest">Editorial Content Pillars</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {strategy.contentRoadmap.contentPillars.map((pillar, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-3">
                        <span className="text-lg font-black font-mono text-indigo-400">#0{idx + 1}</span>
                        <span className="text-xs font-bold text-slate-800 leading-snug">{pillar}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social Posts Calendar */}
                <div className="space-y-3">
                  <h3 className="text-xs font-black uppercase text-slate-400 tracking-widest">Scroll-Stopping Social Campaigns</h3>
                  <div className="grid grid-cols-1 gap-4">
                    {strategy.contentRoadmap.socialPostIdeas.map((post, idx) => (
                      <div key={idx} className="p-5 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
                        <div className="flex justify-between items-center text-xs pb-2 border-b border-light">
                          <span className="font-extrabold text-indigo-600 uppercase tracking-widest font-mono">Creative #{idx + 1}</span>
                          <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 font-black rounded-full text-[10px] leading-none">
                            {post.platform}
                          </span>
                        </div>
                        
                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="block text-[9px] font-black text-slate-400 tracking-widest uppercase">Platform Hook Focus</span>
                            <blockquote className="italic text-slate-800 border-l-2 border-indigo-500 pl-3 font-medium py-0.5 my-1">
                              &ldquo;{post.hook}&rdquo;
                            </blockquote>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1.5">
                            <div>
                              <span className="block text-[9px] font-black text-slate-400 tracking-widest uppercase">Interactive Topic Brief</span>
                              <p className="text-slate-650 leading-relaxed font-semibold pt-0.5">{post.topic}</p>
                            </div>
                            <div>
                              <span className="block text-[9px] font-black text-slate-400 tracking-widest uppercase">Suggested Visual / Feed Asset</span>
                              <p className="text-slate-600 italic bg-amber-50/10 p-2 rounded-lg border border-amber-100/20 pt-0.5">{post.visualBrief}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Newsletter Template */}
                <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                  <h3 className="text-xs font-black uppercase text-slate-800 tracking-widest">Lead Retaining Newsletter Blueprint</h3>
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded-xl border border-slate-150">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Subject Line Recommendation</span>
                      <h4 className="text-xs font-bold text-slate-800 pt-0.5">&ldquo;{strategy.contentRoadmap.newsletterTemplate.subjectLine}&rdquo;</h4>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Structure & Flow Section Markers</span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {strategy.contentRoadmap.newsletterTemplate.structure.map((marker, idx) => (
                          <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 flex gap-2 items-center">
                            <span className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-xs font-semibold text-slate-700">{marker}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 4: COMPETITOR PLAYBOOK */}
            {activeTab === 'competitors' && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xs font-black uppercase text-indigo-600 tracking-widest">Competitor Defeat Blueprint</h3>
                  <p className="text-xs text-slate-405">Converting their structural weaknesses into your direct acquisition leverage.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Identified Gaps */}
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
                      Identified Market Gaps
                    </h4>
                    <p className="text-[11px] text-slate-405 leading-relaxed">
                      Based on competitor indicators, these are the highly leverageable gaps left entirely vulnerable:
                    </p>
                    <ul className="space-y-2 pt-1">
                      {strategy.competitorPlaybook.gapsIdentified.map((gap, idx) => (
                        <li key={idx} className="text-xs text-slate-700 flex items-start gap-1 p-2 bg-white border border-slate-100 rounded-xl">
                          <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-1.5 shrink-0" />
                          <span>{gap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tactical recommendations */}
                  <div className="p-5 bg-indigo-50/35 rounded-2xl border border-indigo-100/60 space-y-3">
                    <h4 className="text-xs font-black uppercase text-indigo-800 tracking-wider flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-indigo-600" />
                      Counter-Tactics (To Stand Alone)
                    </h4>
                    <p className="text-[11px] text-indigo-700/80 leading-relaxed">
                      Deploy these surgical adjustments immediately to draw customer mindshare securely to your SME:
                    </p>
                    <ul className="space-y-2 pt-1">
                      {strategy.competitorPlaybook.tacticalRecommendations.map((rec, idx) => (
                        <li key={idx} className="text-xs text-slate-700 flex items-start gap-1 p-2 bg-white border border-indigo-150 rounded-xl">
                          <span className="text-indigo-600 font-extrabold mr-1">✓</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: BUDGET & KPIS SCORECARD */}
            {activeTab === 'budget' && (
              <div className="space-y-8">
                
                {/* Budget Allocator grid */}
                <div className="space-y-3">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-black uppercase text-emerald-700 tracking-widest">Monthly Media Allocator</h3>
                    <span className="text-[10px] text-slate-400 font-semibold font-mono">Sri Lankan Rupee (LKR) Custom Split</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {strategy.budgetAllocation.map((channel, idx) => (
                      <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight">{channel.channel}</h4>
                            <span className="text-[10px] text-slate-400 font-black">{channel.percentage}% Allocation</span>
                          </div>
                          <span className="font-mono text-xs font-black text-emerald-600 bg-white px-2 py-1 rounded-md border border-slate-100">
                            {channel.estimatedCostLKR}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-normal">{channel.rationale}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* KPI playbooks */}
                <div className="space-y-3 p-5 bg-indigo-950/20 text-indigo-900 rounded-2xl border border-indigo-100/40">
                  <h3 className="text-xs font-black uppercase text-indigo-850 tracking-widest flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-indigo-600" />
                    Performance Benchmark Scorecard
                  </h3>
                  <p className="text-[11px] text-indigo-800 mb-2">
                    Measure and trace these performance metrics systematically to safeguard marketing ROI and CPA.
                  </p>

                  <div className="grid grid-cols-1 gap-3 pt-2">
                    {strategy.kpiPlaybook.map((kpi, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-indigo-150 text-xs shadow-3xs flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Scorecard Dimension</span>
                          <h4 className="font-bold text-slate-800">{kpi.metric}</h4>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Target Benchmark</span>
                          <p className="font-extrabold text-indigo-700">{kpi.targetBenchmark}</p>
                        </div>

                        <div className="space-y-1 md:max-w-xs">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Instrumentation Tracking Method</span>
                          <p className="text-slate-500 text-[11px] font-medium leading-relaxed">{kpi.trackingMethod}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
