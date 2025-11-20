import React from 'react';
import { CONTENT } from '../constants';
import { Zap, Layers, BookOpen } from 'lucide-react';

export const AsymmetricAdvantage: React.FC = () => {
  const { tagline, description, items } = CONTENT.advantage;
  const icons = [Zap, Layers, BookOpen];

  return (
    <section className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            {tagline}
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <div key={idx} className="relative group">
                <div className="absolute -inset-px rounded-lg bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <div className="relative h-full p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-colors">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900 mb-6 border border-slate-700">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {item.title.split('—')[0]}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-4">
                     {item.title.split('—')[1]}
                  </p>
                  <p className="text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};