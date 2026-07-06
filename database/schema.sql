-- AWR Legal Operations Platform — Phase 1 Schema
-- Supabase-compatible (stubbed: mock data for Phase 1 MVP)

CREATE TABLE entities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  short_name TEXT,
  code TEXT UNIQUE,
  country TEXT DEFAULT 'UAE',
  jurisdiction TEXT,
  registration_number TEXT,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE matters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  matter_number TEXT UNIQUE NOT NULL,       -- AWR-YYYY-XXXX
  name TEXT NOT NULL,
  entity_id UUID REFERENCES entities(id),
  counterparty TEXT,
  counterparty_contact TEXT,
  matter_type TEXT,                          -- Distribution Agreement, Lease, etc.
  category TEXT,                             -- Corporate, Litigation, Real Estate
  lead_lawyer TEXT,
  supporting_lawyers TEXT[],
  business_owner TEXT,
  status TEXT DEFAULT 'Draft' CHECK (status IN (
    'Draft','In Progress','Awaiting Information','Under Review',
    'Pending Signature','Completed','Closed','Cancelled'
  )),
  priority TEXT DEFAULT 'Medium' CHECK (priority IN ('High','Medium','Low')),
  date_opened DATE DEFAULT CURRENT_DATE,
  target_completion_date DATE,
  completion_date DATE,
  description TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  matter_id UUID REFERENCES matters(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  doc_type TEXT,
  category TEXT CHECK (category IN (
    'Agreement','Corporate Record','Trade License','Power of Attorney',
    'Board Resolution','Regulatory Approval','Insurance','IP',
    'Litigation','Compliance','Precedent','Other'
  )),
  version TEXT DEFAULT 'V1',
  uploaded_by TEXT,
  effective_date DATE,
  expiry_date DATE,
  file_path TEXT,
  file_size BIGINT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE precedents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT,
  tags TEXT[],
  is_template BOOLEAN DEFAULT false,
  file_path TEXT,
  uploaded_by TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'Lawyer' CHECK (role IN (
    'System Administrator','Head of Legal','Senior Lawyer','Lawyer','Read-Only'
  )),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes for search
CREATE INDEX idx_matters_entity ON matters(entity_id);
CREATE INDEX idx_matters_number ON matters(matter_number);
CREATE INDEX idx_matters_status ON matters(status);
CREATE INDEX idx_documents_matter ON documents(matter_id);
CREATE INDEX idx_documents_expiry ON documents(expiry_date);
CREATE INDEX idx_precedents_category ON precedents(category);