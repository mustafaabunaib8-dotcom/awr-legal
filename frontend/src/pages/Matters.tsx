import { useState } from 'react';
import { Search as SearchIcon, Plus, Filter } from 'lucide-react';
import { mockMatters } from '../mock-data';

const statusColors: Record<string, string> = {
  'Draft': 'bg-gray-100 text-gray-700', 'In Progress': 'bg-blue-100 text-blue-700',
  'Awaiting Information': 'bg-amber-100 text-amber-700', 'Under Review': 'bg-purple-100 text-purple-700',
  'Pending Signature': 'bg-rose-100 text-rose-700', 'Completed': 'bg-emerald-100 text-emerald-700',
  'Closed': 'bg-gray-100 text-gray-500', 'Cancelled': 'bg-red-100 text-red-700',
};

export default function Matters() {
  const [search, setSearch] = useState('');
  const filtered = mockMatters.filter(m => !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.matter_number.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Matter Management</h1><p className="text-sm text-gray-500 mt-1">{filtered.length} matters · AWR-YYYY-XXXX numbering</p></div>
        <button className="px-4 py-2.5 bg-[#c9a84c] hover:bg-[#b8942f] text-white font-semibold rounded-lg transition-colors flex items-center gap-2"><Plus className="w-4 h-4" />New Matter</button>
      </div>

      <div className="bg-white rounded-xl border mb-4 p-3 flex gap-3">
        <div className="flex-1 relative"><SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><input className="w-full pl-9 pr-4 py-2 rounded-lg border bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c]/20" placeholder="Search by matter number, name, or counterparty..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <button className="px-4 py-2 border rounded-lg text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"><Filter className="w-4 h-4" />Filters</button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left text-gray-500"><th className="p-3 font-medium">Matter #</th><th className="p-3 font-medium">Name</th><th className="p-3 font-medium">Entity</th><th className="p-3 font-medium">Counterparty</th><th className="p-3 font-medium">Lead Lawyer</th><th className="p-3 font-medium">Status</th><th className="p-3 font-medium">Priority</th><th className="p-3 font-medium">Opened</th></tr></thead>
          <tbody>
            {filtered.map(m => (
              <tr key={m.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-mono text-xs text-blue-600">{m.matter_number}</td>
                <td className="p-3 max-w-[200px] truncate font-medium">{m.name}</td>
                <td className="p-3 text-xs text-gray-500">{m.entity_name}</td>
                <td className="p-3 text-xs">{m.counterparty || '—'}</td>
                <td className="p-3 text-xs">{m.lead_lawyer}</td>
                <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[m.status]}`}>{m.status}</span></td>
                <td className="p-3"><span className={`text-xs font-semibold ${m.priority === 'High' ? 'text-red-600' : m.priority === 'Medium' ? 'text-amber-600' : 'text-gray-500'}`}>{m.priority}</span></td>
                <td className="p-3 text-xs text-gray-400">{new Date(m.date_opened).toLocaleDateString('en-GB')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}