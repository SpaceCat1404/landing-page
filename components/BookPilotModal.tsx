import React, { useState } from 'react';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { PilotFormData } from '../types';
import { CONTENT } from '../constants';
import { CheckCircle } from 'lucide-react';

interface BookPilotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookPilotModal: React.FC<BookPilotModalProps> = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<PilotFormData>({
    contactName: '',
    email: '',
    timing: '',
    outcome: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Contact Name: ${formData.contactName}\nEmail: ${formData.email}\nTiming: ${formData.timing}\nOutcome: ${formData.outcome}\nConstraints: ${formData.constraints || ''}`;
    window.location.href = `mailto:info@armagi.co?subject=Pilot Request&body=${encodeURIComponent(body)}`;
    setIsSubmitted(true);
  };

  const renderSuccess = () => (
    <div className="text-center py-8">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 mb-4">
        <CheckCircle className="h-6 w-6 text-emerald-600" />
      </div>
      <h3 className="text-lg font-medium leading-6 text-slate-900">Request Received</h3>
      <p className="mt-2 text-sm text-slate-500">
        Thanks {formData.contactName}. We've assigned Run ID <span className="font-mono text-slate-700 bg-slate-100 px-1 rounded">P_{Math.floor(Math.random() * 10000)}</span> to your request.
      </p>
      <p className="mt-4 text-sm text-slate-500">
        A member of our ops team will email you within 1 business day with a draft pilot scope and estimate.
      </p>
      <div className="mt-6">
        <Button onClick={onClose} variant="outline">Close</Button>
      </div>
    </div>
  );

  const renderForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Contact Name <span className="text-red-500">*</span></label>
        <input 
          type="text" 
          required 
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
          value={formData.contactName}
          onChange={e => setFormData({...formData, contactName: e.target.value})}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Work Email <span className="text-red-500">*</span></label>
        <input 
          type="email" 
          required 
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
          value={formData.email}
          onChange={e => setFormData({...formData, email: e.target.value})}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Preferred Timing</label>
        <select 
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
          value={formData.timing}
          onChange={e => setFormData({...formData, timing: e.target.value})}
        >
          <option value="">Select...</option>
          <option value="asap">As soon as possible</option>
          <option value="2weeks">In 2 weeks</option>
          <option value="month">Next month</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Desired Outcome</label>
        <textarea 
          required
          rows={3}
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
          placeholder="e.g. Validate if we can automate our intake process..."
          value={formData.outcome}
          onChange={e => setFormData({...formData, outcome: e.target.value})}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Constraints / Compliance Notes</label>
        <input 
          type="text" 
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border p-2"
          placeholder="e.g. Data residency in EU required"
          value={formData.constraints || ''}
          onChange={e => setFormData({...formData, constraints: e.target.value})}
        />
      </div>
      
      <div className="bg-slate-50 p-3 rounded text-xs text-slate-500">
        <p className="font-medium mb-1">Pricing Note:</p>
        {CONTENT.pilot.pricingTeaser}
      </div>

      <div className="mt-5 sm:mt-6">
        <Button type="submit" fullWidth>Submit Request</Button>
      </div>
    </form>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isSubmitted ? 'Request Submitted' : 'Book a Pilot'}>
      {isSubmitted ? renderSuccess() : renderForm()}
    </Modal>
  );
};