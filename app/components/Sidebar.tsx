'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const basePath = '/logistics-mvp';
const nav = [
  { name: 'Dashboard', href: '/', icon: '📊' },
  { name: 'Deliveries', href: '/deliveries', icon: '📦' },
  { name: 'Drivers', href: '/drivers', icon: '🚛' },
  { name: 'Tracking', href: '/tracking', icon: '📍' },
  { name: 'Routes', href: '/routes', icon: '🗺️' },
  { name: 'Settings', href: '/settings', icon: '⚙️' },
];
export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col">
      <div className="p-5 border-b border-slate-700">
        <h1 className="text-xl font-bold text-orange-400">FleetPulse</h1>
        <p className="text-xs text-slate-400 mt-1">Real-Time Logistics</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map(n => {
          const full = basePath + n.href;
          const active = pathname === full || (n.href !== '/' && pathname.startsWith(full));
          return (
            <Link key={n.name} href={n.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
              <span>{n.icon}</span>{n.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-sm font-bold">M</div>
          <div><p className="text-sm font-medium">Mitchell A.</p><p className="text-xs text-slate-400">Dispatcher</p></div>
        </div>
      </div>
    </aside>
  );
}
