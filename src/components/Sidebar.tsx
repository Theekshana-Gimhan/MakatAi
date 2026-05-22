import React from 'react';
import { Target, Compass, PenTool, Megaphone, Sparkles, Building2 } from 'lucide-react';
import { ActiveSection } from '../types';

interface SidebarProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
  businessName: string;
}

export default function Sidebar({ activeSection, setActiveSection, businessName }: SidebarProps) {
  const menuItems = [
    {
      id: 'setup' as ActiveSection,
      label: 'Setup & Analysis',
      icon: Target,
      description: 'Business SWOT & landscape'
    },
    {
      id: 'strategist' as ActiveSection,
      label: 'The Strategist',
      icon: Compass,
      description: '30-day customized CMO roadmap'
    },
    {
      id: 'content' as ActiveSection,
      label: 'Content Creator',
      icon: PenTool,
      description: 'Copywriting & social media assets'
    },
    {
      id: 'campaign' as ActiveSection,
      label: 'Ad Campaign Manager',
      icon: Megaphone,
      description: 'Meta & Google paid spend builder'
    }
  ];

  return (
    <aside className="w-80 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800 shrink-0 h-screen sticky top-0 font-sans">
      {/* Branding */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-lg text-white shadow-md shadow-indigo-500/10">
            <Building2 className="w-6 h-6" id="logo-icon" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-white leading-none">AI Agency</h1>
            <span className="text-xs font-semibold text-indigo-400 tracking-wider uppercase">In a Box</span>
          </div>
        </div>
      </div>

      {/* User Business Highlight if entered */}
      {businessName && (
        <div className="mx-4 mt-5 p-3.5 bg-slate-800/40 border border-slate-800/80 rounded-xl flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></div>
          <div className="min-w-0">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Brand Profile</p>
            <p className="text-sm font-semibold text-slate-200 truncate">{businessName}</p>
          </div>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full text-left flex gap-4 p-4 rounded-xl transition duration-150 group cursor-pointer ${
                isActive
                  ? 'bg-indigo-600/10 border border-indigo-500/20 text-indigo-300'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 border border-transparent'
              }`}
              style={{ minHeight: '48px' }}
            >
              <Icon className={`w-5 h-5 mt-0.5 shrink-0 transition-transform ${
                isActive ? 'text-indigo-400 scale-105' : 'text-slate-400 group-hover:text-slate-200'
              }`} />
              <div>
                <span className={`block text-sm font-semibold tracking-wide ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-slate-100'}`}>
                  {item.label}
                </span>
                <span className="block text-xs text-slate-500 font-medium mt-0.5 max-w-[190px]">
                  {item.description}
                </span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/30">
        <div className="p-3 bg-gradient-to-br from-indigo-950/40 to-slate-900 rounded-lg border border-slate-800/50">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 animate-bounce" />
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">SME Powerhouse</h4>
          </div>
          <p className="text-[11px] text-slate-400 tracking-normal leading-relaxed">
            Slick DIY SWOT strategy, content, and precision ad blueprints. Powered by intelligent market models.
          </p>
        </div>
      </div>
    </aside>
  );
}
