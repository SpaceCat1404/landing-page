import React, { useState, useEffect } from 'react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { CONTENT, MOCK_OPPORTUNITIES } from '../constants';
import { DiscoveryFormData } from '../types';
import { Loader2, CheckCircle2, AlertTriangle, FileText, ArrowRight } from 'lucide-react';

interface DiscoveryFlowProps {
  isOpen: boolean;
  onClose: () => void;
  onBookPilot: () => void;
}

type Step = 'FORM' | 'SCANNING' | 'RESULTS';

export const DiscoveryFlow: React.FC<DiscoveryFlowProps> = ({ isOpen, onClose, onBookPilot }) => {
  const [step, setStep] = useState<Step>('FORM');
  const [formData, setFormData] = useState<DiscoveryFormData>({ email: '', companyName: '' });
  const [runId, setRunId] = useState<string>('');
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Reset state on open
  useEffect(() => {
    if (isOpen && step === 'RESULTS') {
      // keep results if re-opening? For now, let's reset to demonstrate flow
      setStep('FORM');
      setLoadingProgress(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('SCANNING');
    setRunId(`r_${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
    
    // Simulate scan
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setStep('RESULTS'), 600);
      }
      setLoadingProgress(progress);
    }, 300);
  };

  const renderForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="col-span-2">
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">Work Email <span className="text-red-500">*</span></label>
          <input
            type="email"
            id="email"
            required
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
            placeholder="you@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div className="col-span-2">
          <label htmlFor="company" className="block text-sm font-medium text-slate-700">Company Name <span className="text-red-500">*</span></label>
          <input
            type="text"
            id="company"
            required
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
            placeholder="Acme Corp"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="size" className="block text-sm font-medium text-slate-700">Company Size</label>
          <select
            id="size"
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
            value={formData.size || ''}
            onChange={(e) => setFormData({ ...formData, size: e.target.value })}
          >
            <option value="">Select...</option>
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="51-200">51-200</option>
            <option value="200+">200+</option>
          </select>
        </div>
        <div>
          <label htmlFor="industry" className="block text-sm font-medium text-slate-700">Industry</label>
          <input
            type="text"
            id="industry"
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
            placeholder="e.g. Logistics"
            value={formData.industry || ''}
            onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
          />
        </div>
        <div className="col-span-2">
          <label htmlFor="note" className="block text-sm font-medium text-slate-700">Short Note (Optional)</label>
          <textarea
            id="note"
            rows={2}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
            placeholder="Focusing on operational efficiency..."
            value={formData.note || ''}
            onChange={(e) => setFormData({ ...formData, note: e.target.value })}
          />
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs text-slate-500 mb-4">
          {CONTENT.legal.consent}
        </p>
        <Button type="submit" fullWidth>
          Discover Opportunities
        </Button>
      </div>
    </form>
  );

  const renderScanning = () => (
    <div className="py-12 flex flex-col items-center justify-center text-center">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
        <div 
          className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"
        ></div>
      </div>
      <h4 className="text-lg font-medium text-slate-900">Scanning public signals...</h4>
      <p className="text-sm text-slate-500 mt-2">Run ID: {runId}</p>
      <p className="text-xs text-slate-400 mt-1">Analyzing market fit for {formData.companyName}</p>
      
      <div className="w-full max-w-xs bg-slate-100 rounded-full h-2.5 mt-6">
        <div className="bg-primary h-2.5 rounded-full transition-all duration-300" style={{ width: `${loadingProgress}%` }}></div>
      </div>
      <p className="text-xs text-slate-400 mt-4">Results will appear in under 5 seconds</p>
    </div>
  );

  const renderResults = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start">
        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-blue-900">Scan Complete — Run ID {runId}</p>
          <p className="text-sm text-blue-700 mt-1">We found 3 high-potential opportunities based on public signals.</p>
        </div>
      </div>

      <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
        {MOCK_OPPORTUNITIES.map((opp) => (
          <div key={opp.id} className="border border-slate-200 rounded-lg p-4 hover:border-primary/50 transition-colors bg-white shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-semibold text-slate-900">{opp.title}</h4>
              {opp.regulatoryFlag && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Reg Review
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 mb-3">{opp.insight}</p>
            
            <div className="flex space-x-4 mb-4 text-xs text-slate-500">
              <span className="px-2 py-1 bg-slate-100 rounded">Impact: <span className="font-medium text-slate-900">{opp.impact}</span></span>
              <span className="px-2 py-1 bg-slate-100 rounded">Risk: <span className="font-medium text-slate-900">{opp.risk}</span></span>
              {opp.scaffoldable && <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded border border-emerald-100">Ready to Scaffold</span>}
            </div>

            <div className="flex space-x-3">
              <Button variant="outline" className="flex-1 h-9 text-xs" onClick={() => alert(`Generating One-Pager for ${runId}... (Mock Action)`)}>
                <FileText className="h-3 w-3 mr-2" />
                Generate One-Pager
              </Button>
              <Button variant="primary" className="flex-1 h-9 text-xs" onClick={() => { onClose(); onBookPilot(); }}>
                <ArrowRight className="h-3 w-3 mr-2" />
                Request Pilot
              </Button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="border-t border-slate-100 pt-4 text-center">
        <p className="text-xs text-slate-500">Need help interpreting these? <button className="text-primary hover:underline">Contact Support</button></p>
      </div>
    </div>
  );

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={step === 'RESULTS' ? 'Discovery Results' : 'Discover Opportunities'}
    >
      {step === 'FORM' && renderForm()}
      {step === 'SCANNING' && renderScanning()}
      {step === 'RESULTS' && renderResults()}
    </Modal>
  );
};