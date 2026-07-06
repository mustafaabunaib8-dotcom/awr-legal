# AWR Legal Operations Platform — Phase 1 MVP
## Product Build Brief

### What This Is
Enterprise-grade Legal Matter Management platform for Al Rostamani Group.
Single source of truth for matters, agreements, entities, and precedents.

### Phase 1 Scope (this build)
1. **Dashboard** — KPIs, quick actions, activity feed
2. **Entity Register** — CRUD, search, entity dashboard
3. **Matter Management** — auto-numbering (AWR-YYYY-XXXX), full CRUD, status workflow
4. **Document Repository** — per-matter, version control, categories
5. **Precedent Library** — searchable, tagged, template download
6. **Search** — global, across all modules
7. **User/Permissions** — RBAC (stubbed for Phase 1)
8. **Reporting** — basic exports

### Tech Stack
- Frontend: React 18 + TypeScript + Vite 5 + Tailwind CSS
- Backend: Supabase (stubbed — mock data for Phase 1)
- Auth: Email/password (stubbed, Entra ID in Phase 3)
- Host: Vercel (free tier)
- Design: iManage/HighQ-inspired enterprise look

### Database Schema (Phase 1)
```
entities (id, name, short_name, code, country, jurisdiction, reg_number, status, created_at)
matters (id, matter_number UNIQUE, name, entity_id FK, counterparty, type, category, lead_lawyer, status, priority, date_opened, target_date, description)
documents (id, matter_id FK, name, type, category, version, uploaded_by, uploaded_at, effective_date, expiry_date, file_path)
users (id, email, name, role)
```