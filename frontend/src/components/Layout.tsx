import { type ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building2, Briefcase, BookOpen, Search, Menu, Bell } from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/entities', icon: Building2, label: 'Entities' },
  { to: '/matters', icon: Briefcase, label: 'Matters' },
  { to: '/precedents', icon: BookOpen, label: 'Precedents' },
  { to: '/search', icon: Search, label: 'Search' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0a1628] text-white transform transition-transform lg:translate-x-0 lg:static lg:inset-auto ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div className="w-8 h-8 rounded bg-[#c9a84c] flex items-center justify-center font-bold text-[#0a1628] text-sm">AWR</div>
          <div>
            <p className="font-semibold text-sm">Legal Ops</p>
            <p className="text-[10px] text-white/40">Al Rostamani Group</p>
          </div>
        </div>
        <nav className="px-3 py-4 space-y-1">
          {navItems.map(item => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active ? 'bg-[#c9a84c] text-[#0a1628] font-semibold' : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          <button className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-100" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4 ml-auto">
            <button className="p-2 rounded-lg hover:bg-gray-100 relative"><Bell className="w-5 h-5 text-gray-500" /><span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" /></button>
            <div className="flex items-center gap-2 text-sm"><div className="w-8 h-8 rounded-full bg-[#c9a84c] flex items-center justify-center text-white text-xs font-bold">AS</div><span className="hidden sm:inline text-gray-700">Ahmed Al Suwaidi</span></div>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}