import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { mockMatters, mockEntities, mockDocuments, mockPrecedents } from '../mock-data';

export default function Search() {
  const [query, setQuery] = useState('');

  const matterResults = query.length > 0 ? mockMatters.filter(m => m.name.toLowerCase().includes(query.toLowerCase()) || m.matter_number.toLowerCase().includes(query.toLowerCase()) || (m.counterparty && m.counterparty.toLowerCase().includes(query.toLowerCase()))) : [];
  const entityResults = query.length > 0 ? mockEntities.filter(e => e.name.toLowerCase().includes(query.toLowerCase())) : [];
  const docResults = query.length > 0 ? mockDocuments.filter(d => d.name.toLowerCase().includes(query.toLowerCase())) : [];
  const precedentResults = query.length > 0 ? mockPrecedents.filter(p => p.name.toLowerCase().includes(query.toLowerCase())) : [];

  const totalHits = matterResults.length + entityResults.length + docResults.length + precedentResults.length;

  return (
    <div>
      <div className="mb-6"><h1 className="text-2xl font-bold text-gray-900">Enterprise Search</h1><p className="text-sm text-gray-500 mt-1">Search across matters, entities, documents, and precedents</p></div>

      <div className="bg-white rounded-xl border p-4 mb-6">
        <div className="relative"><SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input className="w-full pl-10 pr-4 py-3 rounded-lg border bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c]/20" placeholder="Search by matter number, name, counterparty, document..." value={query} onChange={e => setQuery(e.target.value)} autoFocus /></div>
      </div>

      {query.length > 0 && (
        <div>
          <p className="text-sm text-gray-500 mb-4">{totalHits} results for "{query}"</p>
          {matterResults.length > 0 && (
            <div className="mb-6"><h2 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide text-gray-400">Matters</h2><div className="space-y-2">{matterResults.map(m => <div key={m.id} className="bg-white rounded-lg border p-4"><p className="font-mono text-xs text-blue-600">{m.matter_number}</p><p className="font-medium text-gray-900">{m.name}</p><p className="text-sm text-gray-500">{m.entity_name} · {m.status} · {m.lead_lawyer}</p></div>)}</div></div>
          )}
          {entityResults.length > 0 && (
            <div className="mb-6"><h2 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide text-gray-400">Entities</h2><div className="space-y-2">{entityResults.map(e => <div key={e.id} className="bg-white rounded-lg border p-4"><p className="font-medium text-gray-900">{e.name}</p><p className="text-sm text-gray-500">{e.jurisdiction} · {e.status}</p></div>)}</div></div>
          )}
          {docResults.length > 0 && (
            <div className="mb-6"><h2 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide text-gray-400">Documents</h2><div className="space-y-2">{docResults.map(d => <div key={d.id} className="bg-white rounded-lg border p-4"><p className="font-medium text-gray-900">{d.name}</p><p className="text-sm text-gray-500">{d.category} · V{d.version} · {d.uploaded_by}</p></div>)}</div></div>
          )}
          {precedentResults.length > 0 && (
            <div><h2 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide text-gray-400">Precedents</h2><div className="space-y-2">{precedentResults.map(p => <div key={p.id} className="bg-white rounded-lg border p-4 flex justify-between items-center"><div><p className="font-medium text-gray-900">{p.name}</p><p className="text-sm text-gray-500">{p.category}</p></div>{p.is_template && <span className="text-xs text-amber-600">Template</span>}</div>)}</div></div>
          )}
        </div>
      )}
    </div>
  );
}