import React, { useState } from 'react';
import { CONTENT } from '../constants';
import { Clock, Copy, ShieldCheck, ChevronDown, ChevronUp, FileText, Code, History } from 'lucide-react';

export const DepthProof: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { cards, expandable } = CONTENT.depthProof;

  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Clock className="h-6 w-6 text-primary" />;
      case 1: return <Copy className="h-6 w-6 text-primary" />;
      case 2: return <ShieldCheck className="h-6 w-6 text-primary" />;
      default: return null;
    }
  };

  const renderCardVisual = (idx: number) => {
    if (idx === 0) {
      return (
        <div className="mt-4 inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
          {cards[0].stat}
        </div>
      );
    }
    if (idx === 1) {
      return (
        <div className="mt-4 flex gap-2">
          {cards[1].tags?.map((tag, i) => (
            <span key={i} className="inline-flex items-center rounded bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
              {tag}
            </span>
          ))}
        </div>
      );
    }
    if (idx === 2) {
      return (
        <div className="mt-4 flex items-center text-xs text-slate-500 bg-slate-50 p-2 rounded border border-slate-100">
          <div className="h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
          {cards[2].visualLabel} Verified
        </div>
      );
    }
  };

  return (
    <section className="relative bg-white py-12 border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card, idx) => (
            <div key={idx} className="flex flex-col border-l-4 border-primary/10 pl-6 py-2 hover:border-primary transition-colors duration-300">
              <div className="mb-2 flex items-center">
                {getIcon(idx)}
                <h3 className="ml-3 text-lg font-semibold text-slate-900">{card.title}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {card.body}
              </p>
              <div>{renderCardVisual(idx)}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="group inline-flex items-center text-sm font-medium text-slate-500 hover:text-primary transition-colors"
          >
            <span>{expandable.trigger}</span>
            {isExpanded ? (
              <ChevronUp className="ml-2 h-4 w-4 text-slate-400 group-hover:text-primary" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4 text-slate-400 group-hover:text-primary" />
            )}
          </button>

          <div 
            className={`grid transition-all duration-500 ease-in-out overflow-hidden ${
              isExpanded ? 'grid-rows-[1fr] opacity-100 mt-8' : 'grid-rows-[0fr] opacity-0 mt-0'
            }`}
          >
            <div className="min-h-0 w-full max-w-3xl">
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 grid sm:grid-cols-2 gap-4">
                 {expandable.artifacts.map((artifact, i) => (
                   <div key={i} className="flex items-start space-x-3 text-sm text-slate-700">
                     <div className="mt-0.5 text-primary">
                       {i === 0 ? <FileText className="h-4 w-4" /> : 
                        i === 1 ? <Code className="h-4 w-4" /> :
                        i === 2 ? <History className="h-4 w-4" /> :
                        <CheckCheck className="h-4 w-4" />}
                     </div>
                     <span>{artifact}</span>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper for the check icon in the loop
const CheckCheck = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>
  </svg>
);