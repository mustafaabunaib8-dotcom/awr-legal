import { useState } from 'react';
import { Search as SearchIcon, Download, Star, FileText } from 'lucide-react';
import { mockPrecedents } from '../mock-data';

export default function Precedents() {
  const [search, setSearch] = useState('');
  const filtered = mockPrecedents.filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Precedent Library</h1><p className="text-sm text-gray-500 mt-1">{filtered.length} precedents · Knowledge repository</p></div>
        <button className="px-4 py-2.5 bg-[#c9a84c] hover:bg-[#b8942f] text-white font-semibold rounded-lg transition-colors flex items-center gap-2"><FileText className="w-4 h-4" />Upload Precedent</button>
      </div>

      <div className="bg-white rounded-xl border mb-4 p-3">
        <div className="relative"><SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input className="w-full pl-9 pr-4 py-2 rounded-lg border bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c]/20" placeholder="Search precedents..." value={search} onChange={e => setSearch(e.target.value)} /></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(p => (
          <div key={p.id} className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0"><FileText className="w-5 h-5 text-amber-600" /></div>
              <div className="min-w-0"><h3 className="font-semibold text-gray-900 truncate">{p.name}</h3><p className="text-xs text-gray-400">{p.category || 'Uncategorized'}</p></div>
            </div>
            {p.tags && <div className="flex flex-wrap gap-1 mb-3">{p.tags.map((t: string) => <span key={t} className="px-2 py-0.5 bg-gray-100 rounded text-[10px] text-gray-500">{t}</span>)}</div>}
            <div className="flex items-center justify-between pt-3 border-t">
              {p.is_template && <span className="flex items-center gap-1 text-xs text-amber-600"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />Template</span>}
              <button className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 ml-auto"><Download className="w-3 h-3" />Download</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}