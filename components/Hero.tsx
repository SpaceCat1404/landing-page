import React, { useState } from 'react';
import { VariantType } from '../types';
import { CONTENT } from '../constants';
import { Button } from './ui/Button';
import { ChevronRight, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onDiscover: () => void;
  onBookPilot: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onDiscover, onBookPilot }) => {
  // Internal state to toggle variant for demonstration purposes
  const [variant, setVariant] = useState<VariantType>(VariantType.ENTERPRISE);
  const content = CONTENT.hero[variant];

  return (
    <section className="relative overflow-hidden bg-white dark:bg-gray-900 pb-16 pt-12 md:pt-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Variant Toggle (Demo Only) */}
        <div className="absolute top-0 right-4 sm:right-8 mt-2">
          <button 
            onClick={() => setVariant(v => v === VariantType.ENTERPRISE ? VariantType.STARTUP : VariantType.ENTERPRISE)}
            className="text-xs text-slate-400 dark:text-gray-500 bg-slate-100 dark:bg-gray-700 px-2 py-1 rounded hover:bg-slate-200 dark:hover:bg-gray-600 transition-colors"
          >
            Switch Tone: {variant}
          </button>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:mx-auto md:max-w-2xl lg:col-span-6 lg:text-left">
            <span className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-900/20 px-3 py-1 text-sm font-medium text-primary ring-1 ring-inset ring-blue-700/10 dark:ring-blue-300/20 mb-6">
              {content.tagline}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
              {content.headline}
            </h1>
            <p className="mt-4 text-xl text-slate-600 dark:text-gray-300 font-medium">
              {content.subhead}
            </p>
            <p className="mt-6 text-lg text-slate-500 dark:text-gray-400 leading-relaxed">
              {content.body}
            </p>
            <div className="mt-8 flex gap-x-4 sm:justify-center lg:justify-start">
              <a href="https://whitespace.armagi.co" target="_blank" className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-primary hover:bg-blue-700 text-white focus:ring-primary shadow-sm">
                {content.primaryCta}
                <ChevronRight className="ml-2 h-4 w-4" />
              </a>
              <Button variant="outline" onClick={onBookPilot}>
                {content.secondaryCta}
              </Button>
            </div>
            <div className="mt-8 flex items-center sm:justify-center lg:justify-start space-x-4 text-sm text-slate-500 dark:text-gray-400">
               <div className="flex items-center">
                  <ShieldCheck className="h-4 w-4 text-accent mr-2" />
                  <span>SOC2 Type II Ready</span>
               </div>
               <div className="flex items-center">
                  <ShieldCheck className="h-4 w-4 text-accent mr-2" />
                  <span>Human-in-loop</span>
               </div>
            </div>
          </div>
          <div className="relative mt-12 sm:mx-auto sm:max-w-lg lg:col-span-6 lg:mx-0 lg:mt-0 lg:flex lg:max-w-none lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
              <div className="relative block w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 aspect-[4/3] flex items-center justify-center border border-slate-200 dark:border-gray-600">
                {/* Placeholder for Hero Image */}
                <div className="text-center p-6">
                    <img src="https://picsum.photos/800/600" alt="Product Interface Preview" className="rounded shadow-sm opacity-90" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 dark:from-gray-900/20 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};