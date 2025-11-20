import React from 'react';
import { CONTENT } from '../constants';
import { Lightbulb, FileCode, PlayCircle } from 'lucide-react';

const icons = [Lightbulb, FileCode, PlayCircle];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">How it works</h2>
          <p className="mt-4 text-lg text-slate-500">From fuzzy idea to working preview in three steps.</p>
        </div>
        
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {CONTENT.howItWorks.map((step, idx) => {
              const Icon = icons[idx];
              return (
                <div key={idx} className="flex flex-col items-center text-center bg-white p-4">
                  <div className="h-16 w-16 rounded-full bg-white border-4 border-blue-50 flex items-center justify-center mb-6 shadow-sm">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{step.step}</h3>
                  <p className="text-slate-600 max-w-xs">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};