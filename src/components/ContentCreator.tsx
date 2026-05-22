import React, { useState } from 'react';
import { PenTool, Check, Copy, Loader2, ArrowRight, Sparkles, AlertCircle, FileText, Send, Mail } from 'lucide-react';
import { ContentData, SwotData, StrategyData } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ContentCreatorProps {
  businessName: string;
  primaryGoal: string;
  swotData: SwotData | null;
  strategyData: StrategyData | null;
  contentData: ContentData | null;
  setContentData: (val: ContentData) => void;
  onNext: () => void;
}

export default function ContentCreator({
  businessName,
  primaryGoal,
  swotData,
  strategyData,
  contentData,
  setContentData,
  onNext
}: ContentCreatorProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'social' | 'newsletter'>('social');

  const handleGenerateContent = async () => {
    if (!businessName) {
      setError("Please fill in your Business Name in Step 1 first.");
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep("Extracting active strategy objectives...");

    const intervals = [
      setTimeout(() => setLoadingStep("Drafting 5 conversion-focused social posts..."), 1500),
      setTimeout(() => setLoadingStep("Configuring platform-specific copy guidelines..."), 3000),
      setTimeout(() => setLoadingStep("Polishing 2 narrative email newsletter outlines..."), 4500)
    ];

    try {
      const response = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          primaryGoal,
          executiveSummary: strategyData?.executiveSummary || "",
          swot: swotData
        })
      });

      intervals.forEach(clearTimeout);

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || "Failed to generate content deliverables.");
      }

      const data: ContentData = await response.json();
      setContentData(data);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred during content generation.");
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

  const handleCopyAllContent = () => {
    if (!contentData) return;
    let text = `Content Deliverables for ${businessName}\n\n`;
    text += `SOCIAL MEDIA POSTS:\n\n`;
    contentData.socialPosts.forEach(post => {
      text += `[Post #${post.postNumber} - ${post.platform}]\n`;
      text += `Copy:\n${post.copy}\n`;
      text += `Suggested Visual: ${post.imageDescription}\n`;
      text += `Hashtags: ${post.hashtags.join(' ')}\n\n`;
    });
    text += `EMAIL NEWSLETTERS:\n\n`;
    contentData.emails.forEach(email => {
      text += `[Email #${email.emailNumber}]\n`;
      text += `Subject: ${email.subjectLine}\n`;
      text += `Hook: ${email.hook}\n`;
      text += `Outline Segment:\n${email.bodySegments.map(b => `- ${b}`).join('\n')}\n`;
      text += `Call to Action: ${email.callToAction}\n\n`;
    });
    handleCopyText(text, 'all-content');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Step 3: Content Creator</h2>
          <p className="text-sm text-slate-500 mt-1">Transform your marketing strategy into launch-ready social and email copywriting assets.</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-100">
          <PenTool className="w-3.5 h-3.5" />
          Powered by Gemini 3.5-Flash
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Strategy Context & Activation */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              Content Generation Panel
            </h3>
            
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Activating the content engine translates your 30-day CMO timeline objectives into <strong>5 highly engaging social media posts</strong> and <strong>2 complete lead-generating email newsletters</strong>.
            </p>

            {strategyData ? (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Active Roadmap Connection</span>
                <p className="text-xs text-slate-600 font-semibold line-clamp-3">
                  {strategyData.executiveSummary}
                </p>
              </div>
            ) : (
              <div className="p-3 bg-amber-50 border border-amber-200/50 rounded-xl">
                <p className="text-xs font-medium text-amber-800 leading-relaxed">
                  No strategy data created yet. You can generate content immediately using baseline settings, or visit <strong>The Strategist</strong> tab first to align deliverables with your weekly goals!
                </p>
              </div>
            )}

            {error && (
              <div className="p-3.5 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl flex items-start gap-2.5 text-xs font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleGenerateContent}
              disabled={loading || !businessName}
              className={`w-full py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-sm active:scale-95 transition-all text-white flex justify-center items-center gap-2 cursor-pointer ${
                loading || !businessName
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/10'
              }`}
              style={{ minHeight: '44px' }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Assets...</span>
                </>
              ) : (
                <>
                  <PenTool className="w-4 h-4" />
                  <span>Generate Content Assets</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Side: Copywriting Workspace */}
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
                  <PenTool className="w-6 h-6 text-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-lg text-slate-800">Drafting Copywriting Deliverables</h4>
                  <p className="text-sm font-medium text-slate-400 max-w-sm animate-pulse">{loadingStep}</p>
                </div>
              </motion.div>
            ) : contentData ? (
              <motion.div
                key="content-box"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                {/* Tab selector for Social vs Newsletter */}
                <div className="flex border-b border-slate-200 bg-white p-1 rounded-xl shadow-2xs">
                  <button
                    onClick={() => setActiveTab('social')}
                    className={`flex-1 py-3 text-center rounded-lg text-xs font-bold tracking-wider uppercase transition flex items-center justify-center gap-2 cursor-pointer ${
                      activeTab === 'social'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Send className="w-3.5 h-3.5" />
                    Social Media Posts ({contentData.socialPosts?.length || 5})
                  </button>
                  <button
                    onClick={() => setActiveTab('newsletter')}
                    className={`flex-1 py-3 text-center rounded-lg text-xs font-bold tracking-wider uppercase transition flex items-center justify-center gap-2 cursor-pointer ${
                      activeTab === 'newsletter'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email Newsletters ({contentData.emails?.length || 2})
                  </button>
                </div>

                {/* SOCIAL POSTS VIEW */}
                {activeTab === 'social' && (
                  <div className="space-y-4">
                    {contentData.socialPosts?.map((post) => (
                      <div key={post.postNumber} className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-2xs relative transition">
                        {/* Header metadata */}
                        <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-md bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600">
                              #{post.postNumber}
                            </span>
                            <span className="text-xs font-bold text-slate-800 uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                              {post.platform} Direct
                            </span>
                          </div>
                          <button
                            onClick={() => handleCopyText(`${post.copy}\n\nSuggested Visual:\n${post.imageDescription}\n\n${post.hashtags.join(' ')}`, `post-${post.postNumber}`)}
                            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer transition"
                            title="Copy Post Content"
                          >
                            {copiedKey === `post-${post.postNumber}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Visual guidelines */}
                        <div className="mb-3 p-3 bg-indigo-50/50 border border-indigo-100/30 rounded-xl">
                          <span className="block text-[9px] font-extrabold text-indigo-500 tracking-wider uppercase mb-1">Suggested Feed Visual</span>
                          <p className="text-xs font-semibold text-indigo-950/80 leading-relaxed italic">
                            &quot;{post.imageDescription}&quot;
                          </p>
                        </div>

                        {/* Copy draft text area */}
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                          <p className="text-sm font-medium leading-relaxed text-slate-700 whitespace-pre-wrap">
                            {post.copy}
                          </p>
                          {post.hashtags && post.hashtags.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/50">
                              {post.hashtags.map((tag, tIdx) => (
                                <span key={tIdx} className="text-[11px] font-bold text-indigo-600 bg-slate-100 hover:bg-indigo-200/50 px-2 py-0.5 rounded border border-slate-200/50 transition">
                                  {tag.startsWith('#') ? tag : `#${tag}`}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* EMAIL NEWSLETTER VIEW */}
                {activeTab === 'newsletter' && (
                  <div className="space-y-4">
                    {contentData.emails?.map((email) => (
                      <div key={email.emailNumber} className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 shadow-2xs relative transition">
                        <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-md bg-amber-50 border border-amber-100 flex items-center justify-center text-[10px] font-bold text-amber-600">
                              #{email.emailNumber}
                            </span>
                            <span className="text-xs font-bold text-slate-800 uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                              Newsletter Variant
                            </span>
                          </div>
                          <button
                            onClick={() => handleCopyText(`Subject: ${email.subjectLine}\n\nHook: ${email.hook}\n\nOutline:\n${email.bodySegments.map(b => `- ${b}`).join('\n')}\n\nCall to Action: ${email.callToAction}`, `email-${email.emailNumber}`)}
                            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-50 cursor-pointer transition"
                            title="Copy Newsletter Outline"
                          >
                            {copiedKey === `email-${email.emailNumber}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>

                        {/* Subject header */}
                        <div className="space-y-3 mb-4 bg-slate-50 border border-slate-100 p-3.5 rounded-xl">
                          <div>
                            <span className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Subject Line</span>
                            <span className="text-sm font-bold text-slate-800 leading-snug">{email.subjectLine}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Opener hook</span>
                            <span className="text-xs font-semibold text-slate-600 block italic leading-relaxed">&quot;{email.hook}&quot;</span>
                          </div>
                        </div>

                        {/* Core topics */}
                        <div className="space-y-2.5">
                          <span className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Newsletter Outline / Body segments</span>
                          <ul className="space-y-2">
                            {email.bodySegments?.map((seg, sIdx) => (
                              <li key={sIdx} className="flex gap-2.5 items-start p-2.5 border border-slate-100 bg-white hover:bg-slate-50 rounded-xl transition">
                                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                  {sIdx + 1}
                                </span>
                                <span className="text-xs font-medium text-slate-600 leading-relaxed">
                                  {seg}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Suggested Call to Action button */}
                        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                          <div className="space-y-0.5">
                            <span className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">Suggested Call To Action</span>
                            <span className="text-xs font-bold text-slate-800">{email.callToAction}</span>
                          </div>
                          <span className="px-3.5 py-1.5 bg-slate-900 text-white rounded-lg text-[10px] font-extrabold uppercase tracking-wide">
                            Sample Button CTA
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action Row */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-100 p-4 rounded-xl border border-slate-200 gap-3">
                  <button
                    onClick={handleCopyAllContent}
                    className="w-full sm:w-auto px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-xs tracking-wide shadow-xs flex justify-center items-center gap-2 cursor-pointer transition"
                    style={{ minHeight: '44px' }}
                  >
                    {copiedKey === 'all-content' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Entire Copy Suite Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Entire Copy Suite (All Posts + Mails)</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={onNext}
                    className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs tracking-wide shadow-sm flex justify-center items-center gap-2 cursor-pointer transition"
                    style={{ minHeight: '44px' }}
                  >
                    <span>Proceed to Ad Campaign</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              // Empty initial card prompt
              <motion.div
                key="empty-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 border-2 border-dashed border-slate-200 rounded-3xl p-10 flex flex-col justify-center items-center text-center space-y-5 bg-white shadow-2xs"
              >
                <div className="bg-slate-100 p-4 rounded-2xl text-slate-400">
                  <PenTool className="w-10 h-10 stroke-[1.5]" />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h4 className="font-bold text-slate-800 text-lg">Copywriting Deliverables Workspace</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Trigger the content engine on the left to generate customized high-conversion post copies, visual asset cues, and structured newsletters.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
