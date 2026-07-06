import { useState } from 'react';
import { Search as SearchIcon, Plus, Filter } from 'lucide-react';
import { mockEntities } from '../mock-data';

export default function Entities() {
  const [search, setSearch] = useState('');

  const filtered = mockEntities.filter(e =>
    !search || e.name.toLowerCase().includes(search.toLowerCase()) || (e.code && e.code.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Entity Register</h1><p className="text-sm text-gray-500 mt-1">{filtered.length} entities</p></div>
        <button className="px-4 py-2.5 bg-[#c9a84c] hover:bg-[#b8942f] text-white font-semibold rounded-lg transition-colors flex items-center gap-2"><Plus className="w-4 h-4" />New Entity</button>
      </div>

      <div className="bg-white rounded-xl border mb-4 p-3 flex gap-3">
        <div className="flex-1 relative"><SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input className="w-full pl-9 pr-4 py-2 rounded-lg border bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c]/20" placeholder="Search entities by name or code..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <button className="px-4 py-2 border rounded-lg text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"><Filter className="w-4 h-4" />Filters</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(e => (
          <div key={e.id} className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div><h3 className="font-semibold text-gray-900">{e.name}</h3><p className="text-xs text-gray-400">{e.code || 'No code'}</p></div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${e.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>{e.status}</span>
            </div>
            <div className="space-y-1.5 text-sm text-gray-500">
              <p>{e.jurisdiction} · {e.country}</p>
              {e.registration_number && <p className="text-xs">Reg: {e.registration_number}</p>}
            </div>
            <div className="mt-3 pt-3 border-t flex gap-2">
              <button className="text-xs px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700">View Details</button>
              <button className="text-xs px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}