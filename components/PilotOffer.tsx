import React from 'react';
import { CONTENT } from '../constants';
import { Check, Target, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

interface PilotOfferProps {
  onBookPilot: () => void;
}

export const PilotOffer: React.FC<PilotOfferProps> = ({ onBookPilot }) => {
  const { bullets, criteria, pricingTeaser } = CONTENT.pilot;

  return (
    <section className="py-16 bg-white dark:bg-gray-900 border-t border-slate-100 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Standard 2-Week Pilot</h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-gray-400">
            A fixed-scope engagement designed to prove value without the bloat.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-gray-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-gray-600 shadow-sm lg:grid lg:grid-cols-2">
          {/* Left Column: What's Included */}
          <div className="p-8 sm:p-10">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/20 mr-3">
                <Check className="h-5 w-5 text-primary" />
              </span>
              What's Included
            </h3>
            <ul className="space-y-4">
              {bullets.map((item, idx) => (
                <li key={idx} className="flex items-start text-slate-600 dark:text-gray-300">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 mr-3 flex-shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Success Criteria & Pricing */}
          <div className="bg-white dark:bg-gray-900 p-8 sm:p-10 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-gray-600 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/20 mr-3">
                  <Target className="h-5 w-5 text-accent" />
                </span>
                Success Criteria
              </h3>
              <ul className="space-y-4 mb-8">
                {criteria.map((item, idx) => (
                  <li key={idx} className="flex items-start text-slate-600 dark:text-gray-300">
                    <div className="h-1.5 w-1.5 rounded-full bg-accent mt-2.5 mr-3 flex-shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-auto bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-4">
                {pricingTeaser}
              </p>
              <Button onClick={onBookPilot} fullWidth className="justify-between group">
                Book a Pilot
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};