// AWR Legal Ops — Type Definitions (Phase 1)

export type EntityStatus = 'Active' | 'Inactive';
export type MatterStatus = 'Draft' | 'In Progress' | 'Awaiting Information' | 'Under Review' | 'Pending Signature' | 'Completed' | 'Closed' | 'Cancelled';
export type Priority = 'High' | 'Medium' | 'Low';
export type DocCategory = 'Agreement' | 'Corporate Record' | 'Trade License' | 'Power of Attorney' | 'Board Resolution' | 'Regulatory Approval' | 'Insurance' | 'IP' | 'Litigation' | 'Compliance' | 'Precedent' | 'Other';
export type UserRole = 'System Administrator' | 'Head of Legal' | 'Senior Lawyer' | 'Lawyer' | 'Read-Only';

export interface Entity {
  id: string;
  name: string;
  short_name?: string;
  code?: string;
  country: string;
  jurisdiction?: string;
  registration_number?: string;
  status: EntityStatus;
  notes?: string;
  created_at: string;
}

export interface Matter {
  id: string;
  matter_number: string;
  name: string;
  entity_id?: string;
  entity_name?: string;
  counterparty?: string;
  counterparty_contact?: string;
  matter_type?: string;
  category?: string;
  lead_lawyer?: string;
  supporting_lawyers?: string[];
  business_owner?: string;
  status: MatterStatus;
  priority: Priority;
  date_opened: string;
  target_completion_date?: string;
  completion_date?: string;
  description?: string;
  notes?: string;
  created_at: string;
}

export interface Document {
  id: string;
  matter_id: string;
  name: string;
  doc_type?: string;
  category: DocCategory;
  version: string;
  uploaded_by?: string;
  effective_date?: string;
  expiry_date?: string;
  file_path?: string;
  file_size?: number;
  notes?: string;
  created_at: string;
}

export interface Precedent {
  id: string;
  name: string;
  category?: string;
  tags?: string[];
  is_template: boolean;
  file_path?: string;
  uploaded_by?: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  created_at: string;
}

// Dashboard KPIs
export interface DashboardStats {
  totalMatters: number;
  activeMatters: number;
  closedMatters: number;
  totalAgreements: number;
  totalEntities: number;
  totalPrecedents: number;
  expiringDocs: number;
  upcomingExpiries: Matter[];
  outstandingObligations: Matter[];
  recentActivity: Activity[];
}

export interface Activity {
  id: string;
  action: string;
  user: string;
  target: string;
  timestamp: string;
}