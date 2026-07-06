import { Link } from 'react-router-dom';
import { Briefcase, Building2, FileText, BookOpen, AlertTriangle, Clock, Plus, Upload, Search as SearchIcon, UserPlus } from 'lucide-react';
import { mockMatters, mockEntities, mockDocuments, mockPrecedents } from '../mock-data';

const stats = [
  { label: 'Total Matters', value: mockMatters.length, icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Active Matters', value: mockMatters.filter(m => !['Completed','Closed','Cancelled'].includes(m.status)).length, icon: Clock, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Closed Matters', value: mockMatters.filter(m => ['Completed','Closed'].includes(m.status)).length, icon: Briefcase, color: 'text-gray-600', bg: 'bg-gray-50' },
  { label: 'Total Entities', value: mockEntities.length, icon: Building2, color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Documents', value: mockDocuments.length, icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Precedents', value: mockPrecedents.length, icon: BookOpen, color: 'text-rose-600', bg: 'bg-rose-50' },
];

const quickActions = [
  { to: '/matters', icon: Plus, label: 'New Matter', color: 'bg-[#c9a84c] hover:bg-[#b8942f]' },
  { to: '/entities', icon: Building2, label: 'Add Entity', color: 'bg-gray-700 hover:bg-gray-800' },
  { to: '/matters', icon: Upload, label: 'Upload Doc', color: 'bg-gray-700 hover:bg-gray-800' },
  { to: '/precedents', icon: BookOpen, label: 'Add Precedent', color: 'bg-gray-700 hover:bg-gray-800' },
  { to: '/search', icon: SearchIcon, label: 'Search', color: 'bg-gray-700 hover:bg-gray-800' },
  { to: '/', icon: UserPlus, label: 'Add User', color: 'bg-gray-700 hover:bg-gray-800' },
];

const statusColors: Record<string, string> = {
  'Draft': 'bg-gray-100 text-gray-700',
  'In Progress': 'bg-blue-100 text-blue-700',
  'Awaiting Information': 'bg-amber-100 text-amber-700',
  'Under Review': 'bg-purple-100 text-purple-700',
  'Pending Signature': 'bg-rose-100 text-rose-700',
  'Completed': 'bg-emerald-100 text-emerald-700',
  'Closed': 'bg-gray-100 text-gray-500',
};

const priorityColors: Record<string, string> = { 'High': 'text-red-600', 'Medium': 'text-amber-600', 'Low': 'text-gray-500' };

export default function Dashboard() {
  const recentMatters = [...mockMatters].sort((a, b) => new Date(b.date_opened).getTime() - new Date(a.date_opened).getTime()).slice(0, 10);
  const expiringDocs = mockDocuments.filter(d => d.expiry_date && new Date(d.expiry_date) < new Date('2026-12-31'));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Legal Operations Dashboard</h1><p className="text-sm text-gray-500 mt-1">Al Rostamani Group — Single Source of Truth</p></div>
        <Link to="/matters"><button className="px-4 py-2.5 bg-[#c9a84c] hover:bg-[#b8942f] text-white font-semibold rounded-lg transition-colors flex items-center gap-2"><Plus className="w-4 h-4" />New Matter</button></Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-xl border p-4 hover:shadow-md transition-shadow">
            <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center mb-3`}><s.icon className={`w-5 h-5 ${s.color}`} /></div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2 mb-6">
        {quickActions.map(a => (
          <Link key={a.label} to={a.to}><button className={`px-4 py-2 text-sm text-white rounded-lg transition-colors flex items-center gap-2 ${a.color}`}><a.icon className="w-4 h-4" />{a.label}</button></Link>
        ))}
      </div>

      {/* Two columns: Recent Matters + Expiring */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Matters */}
        <div className="bg-white rounded-xl border">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Recent Matters</h2>
            <Link to="/matters" className="text-sm text-[#c9a84c] hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b text-left text-gray-500"><th className="p-3 font-medium">Matter #</th><th className="p-3 font-medium">Name</th><th className="p-3 font-medium">Entity</th><th className="p-3 font-medium">Status</th><th className="p-3 font-medium">Priority</th><th className="p-3 font-medium">Date</th></tr></thead>
              <tbody>
                {recentMatters.map(m => (
                  <tr key={m.id} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-mono text-xs text-blue-600">{m.matter_number}</td>
                    <td className="p-3 max-w-[200px] truncate">{m.name}</td>
                    <td className="p-3 text-gray-500 text-xs">{m.entity_name}</td>
                    <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[m.status]}`}>{m.status}</span></td>
                    <td className={`p-3 text-xs font-semibold ${priorityColors[m.priority]}`}>{m.priority}</td>
                    <td className="p-3 text-xs text-gray-400">{new Date(m.date_opened).toLocaleDateString('en-GB')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Expiring Documents */}
        <div className="bg-white rounded-xl border">
          <div className="px-5 py-4 border-b">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-amber-500" />Upcoming Expiries</h2>
          </div>
          <div className="p-4">
            {expiringDocs.length === 0 ? <p className="text-gray-400 text-sm text-center py-8">No documents expiring soon.</p> : (
              <div className="space-y-3">
                {expiringDocs.map(d => (
                  <div key={d.id} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-gray-50">
                    <FileText className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{d.name}</p>
                      <p className="text-xs text-gray-400">Expires: {d.expiry_date}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${new Date(d.expiry_date!) < new Date() ? 'bg-red-100 text-red-700' : new Date(d.expiry_date!) < new Date('2026-09-30') ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {new Date(d.expiry_date!) < new Date() ? 'Expired' : 'Expiring'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}