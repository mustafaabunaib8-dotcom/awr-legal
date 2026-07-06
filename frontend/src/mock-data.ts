import type { Entity, Matter, Document, Precedent, User } from './types';

// --- ENTITIES ---
export const mockEntities: Entity[] = [
  { id: 'e1', name: 'Al Rostamani Trading LLC', short_name: 'ART', code: 'ART-001', country: 'UAE', jurisdiction: 'Dubai', registration_number: '123456', status: 'Active', created_at: '2024-01-15' },
  { id: 'e2', name: 'AWR Properties LLC', short_name: 'AWRP', code: 'AWRP-001', country: 'UAE', jurisdiction: 'Dubai', registration_number: '234567', status: 'Active', created_at: '2024-02-20' },
  { id: 'e3', name: 'AWR Investments Ltd', short_name: 'AWRI', code: 'AWRI-001', country: 'UAE', jurisdiction: 'ADGM', registration_number: '345678', status: 'Active', created_at: '2024-03-10' },
  { id: 'e4', name: 'AWR Logistics FZE', short_name: 'AWRL', code: 'AWRL-001', country: 'UAE', jurisdiction: 'JAFZA', registration_number: '456789', status: 'Inactive', created_at: '2023-06-05' },
];

// --- USERS ---
export const mockUsers: User[] = [
  { id: 'u1', email: 'ahmed@awr.ae', name: 'Ahmed Al Suwaidi', role: 'Head of Legal', created_at: '2024-01-01' },
  { id: 'u2', email: 'fatima@awr.ae', name: 'Fatima Al Mazrouei', role: 'Senior Lawyer', created_at: '2024-01-01' },
  { id: 'u3', email: 'omar@awr.ae', name: 'Omar Al Shamsi', role: 'Lawyer', created_at: '2024-03-01' },
  { id: 'u4', email: 'noura@awr.ae', name: 'Noura Al Kindi', role: 'Lawyer', created_at: '2024-03-15' },
];

// --- MATTERS ---
export const mockMatters: Matter[] = [
  { id: 'm1', matter_number: 'AWR-2026-0001', name: 'ART – ABC LLC – Distribution Agreement', entity_id: 'e1', entity_name: 'Al Rostamani Trading LLC', counterparty: 'ABC LLC', matter_type: 'Distribution Agreement', category: 'Commercial', lead_lawyer: 'Fatima Al Mazrouei', status: 'In Progress', priority: 'High', date_opened: '2026-01-10', target_completion_date: '2026-06-30', description: 'Exclusive distribution agreement for UAE market', created_at: '2026-01-10' },
  { id: 'm2', matter_number: 'AWR-2026-0002', name: 'AWRP – XYZ Holdings – Lease Agreement', entity_id: 'e2', entity_name: 'AWR Properties LLC', counterparty: 'XYZ Holdings', matter_type: 'Lease Agreement', category: 'Real Estate', lead_lawyer: 'Omar Al Shamsi', status: 'Under Review', priority: 'Medium', date_opened: '2026-02-15', target_completion_date: '2026-05-15', created_at: '2026-02-15' },
  { id: 'm3', matter_number: 'AWR-2026-0003', name: 'AWRI – DEF Group – Share Purchase Agreement', entity_id: 'e3', entity_name: 'AWR Investments Ltd', counterparty: 'DEF Group', matter_type: 'SPA', category: 'Corporate', lead_lawyer: 'Ahmed Al Suwaidi', status: 'Pending Signature', priority: 'High', date_opened: '2026-01-20', created_at: '2026-01-20' },
  { id: 'm4', matter_number: 'AWR-2025-0042', name: 'ART – GHI Trading – Supply Agreement', entity_id: 'e1', entity_name: 'Al Rostamani Trading LLC', counterparty: 'GHI Trading', matter_type: 'Supply Agreement', category: 'Commercial', lead_lawyer: 'Fatima Al Mazrouei', status: 'Completed', priority: 'Medium', date_opened: '2025-11-01', completion_date: '2026-02-28', created_at: '2025-11-01' },
  { id: 'm5', matter_number: 'AWR-2025-0043', name: 'AWRP – JKL Properties – Development Agreement', entity_id: 'e2', entity_name: 'AWR Properties LLC', counterparty: 'JKL Properties', matter_type: 'Development Agreement', category: 'Real Estate', lead_lawyer: 'Noura Al Kindi', status: 'Draft', priority: 'Low', date_opened: '2025-12-01', created_at: '2025-12-01' },
];

// --- DOCUMENTS ---
export const mockDocuments: Document[] = [
  { id: 'd1', matter_id: 'm1', name: 'Distribution Agreement V1.pdf', category: 'Agreement', version: 'V1', uploaded_by: 'Fatima Al Mazrouei', effective_date: '2026-01-10', expiry_date: '2029-01-10', file_size: 245000, created_at: '2026-01-10' },
  { id: 'd2', matter_id: 'm2', name: 'Lease Agreement Draft.docx', category: 'Agreement', version: 'V2', uploaded_by: 'Omar Al Shamsi', effective_date: '2026-02-15', expiry_date: '2031-02-15', file_size: 180000, created_at: '2026-02-16' },
  { id: 'd3', matter_id: 'm1', name: 'Trade License ART 2026.pdf', category: 'Trade License', version: 'V1', uploaded_by: 'Fatima Al Mazrouei', effective_date: '2026-01-01', expiry_date: '2027-01-01', file_size: 520000, created_at: '2026-01-05' },
  { id: 'd4', matter_id: 'm3', name: 'Board Resolution SPA.pdf', category: 'Board Resolution', version: 'V1', uploaded_by: 'Ahmed Al Suwaidi', effective_date: '2026-01-20', file_size: 310000, created_at: '2026-01-21' },
  { id: 'd5', matter_id: 'm4', name: 'Supply Agreement Executed.pdf', category: 'Agreement', version: 'Executed', uploaded_by: 'Fatima Al Mazrouei', effective_date: '2025-11-01', expiry_date: '2028-11-01', file_size: 400000, created_at: '2025-11-01' },
  { id: 'd6', matter_id: 'm3', name: 'Power of Attorney.pdf', category: 'Power of Attorney', version: 'V1', uploaded_by: 'Ahmed Al Suwaidi', effective_date: '2026-01-15', expiry_date: '2027-01-15', file_size: 290000, created_at: '2026-01-15' },
];

// --- PRECEDENTS ---
export const mockPrecedents: Precedent[] = [
  { id: 'p1', name: 'Standard NDA Template.docx', category: 'NDA', tags: ['template', 'nda'], is_template: true, uploaded_by: 'Ahmed Al Suwaidi', created_at: '2025-06-01' },
  { id: 'p2', name: 'Service Agreement Template.docx', category: 'Service Agreement', tags: ['template', 'service'], is_template: true, uploaded_by: 'Fatima Al Mazrouei', created_at: '2025-07-15' },
  { id: 'p3', name: 'Distribution Agreement Precedent.pdf', category: 'Supply Agreement', tags: ['distribution', 'commercial'], is_template: false, uploaded_by: 'Fatima Al Mazrouei', created_at: '2025-09-01' },
  { id: 'p4', name: 'SPA Template.docx', category: 'Corporate', tags: ['template', 'spa', 'm&a'], is_template: true, uploaded_by: 'Ahmed Al Suwaidi', created_at: '2025-08-01' },
];