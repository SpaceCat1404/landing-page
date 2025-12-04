import React from 'react';
import { CONTENT } from '../constants';
import { Search, PenTool, Shield } from 'lucide-react';

const icons = [Search, PenTool, Shield];

export const Features: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 dark:bg-gray-800" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {CONTENT.features.map((feature, idx) => {
            const Icon = icons[idx];
            return (
              <div key={idx} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-8 border border-slate-100 dark:border-gray-700 transition-shadow hover:shadow-md">
                <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mb-6">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-gray-300 mb-6 min-h-[3rem]">{feature.description}</p>
                <ul className="space-y-3">
                  {feature.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-start text-sm text-slate-600 dark:text-gray-300">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent mt-2 mr-3 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};