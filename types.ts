export enum VariantType {
  ENTERPRISE = 'ENTERPRISE',
  STARTUP = 'STARTUP'
}

export interface Opportunity {
  id: string;
  title: string;
  insight: string;
  impact: 'High' | 'Medium' | 'Low';
  risk: 'Low' | 'Medium' | 'High';
  scaffoldable: boolean;
  regulatoryFlag?: boolean;
}

export interface DiscoveryFormData {
  email: string;
  companyName: string;
  size?: string;
  industry?: string;
  note?: string;
}

export interface PilotFormData {
  contactName: string;
  email: string;
  phone: string;
  timing: string;
  outcome: string;
  constraints?: string;
}
