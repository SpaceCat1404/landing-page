import React, { useState } from 'react';
import { CONTENT } from '../constants';
import { Lock, Eye, Database, Info } from 'lucide-react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';

const icons = [Eye, Lock, Database];

export const TrustSection: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <section className="py-16 bg-slate-850 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-10 lg:mb-0">
            <h2 className="text-3xl font-bold mb-6">Trust & Compliance</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              {CONTENT.trust.teaser}
            </p>
            <button 
              onClick={() => setModalOpen(true)}
              className="text-accent font-medium hover:text-emerald-300 flex items-center"
            >
              View Trust Principles <Info className="ml-2 h-4 w-4" />
            </button>
          </div>
          
          <div className="grid gap-6">
            {CONTENT.trust.badges.map((badge, idx) => {
              const Icon = icons[idx];
              return (
                <div key={idx} className="flex items-start p-4 rounded-lg bg-slate-800/50 border border-slate-700">
                  <Icon className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-white">{badge.title}</h4>
                    <p className="text-sm text-slate-400 mt-1">{badge.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Trust Center Micro-Interaction Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Trust & Data Handling">
        <div className="space-y-4">
           <p className="text-slate-600">{CONTENT.legal.trustModal}</p>
           <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm text-slate-700">
             <ul className="list-disc pl-5 space-y-2">
               <li><strong>Public Signals Only:</strong> Discovery scans do not access internal systems.</li>
               <li><strong>Data Residency:</strong> Choice of EU/US/APAC processing regions for pilots.</li>
               <li><strong>Human Oversight:</strong> No automated outreach is ever performed.</li>
             </ul>
           </div>
           <div className="flex justify-end">
             <Button onClick={() => setModalOpen(false)}>Close</Button>
           </div>
        </div>
      </Modal>
    </section>
  );
};