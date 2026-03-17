'use client';
import { drivers } from '../data/mockData';
const sc: Record<string, string> = { on_route: 'bg-orange-50 text-orange-700', available: 'bg-emerald-50 text-emerald-700', off_duty: 'bg-gray-100 text-gray-500' };
export default function DriversPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Drivers</h1><p className="text-sm text-gray-500 mt-1">{drivers.length} drivers in fleet</p></div>
        <button className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600">+ Add Driver</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {drivers.map(d => (
          <div key={d.id} className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-sm font-bold">{d.name.split(' ').map(n => n[0]).join('')}</div>
                <div><h3 className="text-sm font-semibold text-gray-900">{d.name}</h3><p className="text-xs text-gray-500">{d.vehicle}</p></div>
              </div>
            </div>
            <div className="space-y-2 text-xs text-gray-500 mb-3">
              <div className="flex justify-between"><span>Location</span><span className="text-gray-700">{d.location}</span></div>
              <div className="flex justify-between"><span>Deliveries</span><span className="text-gray-700">{d.deliveries}</span></div>
              <div className="flex justify-between"><span>Rating</span><span className="text-amber-500">{'★'.repeat(Math.floor(d.rating))} {d.rating}</span></div>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${sc[d.status]}`}>{d.status.replace('_', ' ')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
