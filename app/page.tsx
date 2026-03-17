'use client';
import { stats, deliveries, drivers } from './data/mockData';
export default function Dashboard() {
  const active = deliveries.filter(d => d.status === 'in_transit');
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {[
          { t: 'Active Deliveries', v: stats.activeDeliveries, c: 'text-orange-600' },
          { t: 'Drivers', v: stats.totalDrivers, c: 'text-blue-600' },
          { t: 'On-Time Rate', v: `${stats.onTimeRate}%`, c: 'text-emerald-600' },
          { t: 'Total Deliveries', v: stats.totalDeliveries.toLocaleString(), c: 'text-gray-900' },
          { t: 'Revenue (YTD)', v: `$${(stats.revenue / 1000000).toFixed(1)}M`, c: 'text-emerald-600' },
          { t: 'Avg Delivery', v: `${stats.avgDeliveryTime}h`, c: 'text-purple-600' },
        ].map(c => (
          <div key={c.t} className="bg-white rounded-xl border p-4">
            <p className="text-xs text-gray-500">{c.t}</p>
            <p className={`text-xl font-bold mt-1 ${c.c}`}>{c.v}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Live Deliveries</h3>
          <div className="space-y-3">
            {active.map(d => (
              <div key={d.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <div><p className="text-sm font-medium text-gray-900">{d.id}</p><p className="text-xs text-gray-500">{d.origin} → {d.destination}</p></div>
                  <div className="text-right">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${d.priority === 'express' ? 'bg-red-50 text-red-700' : d.priority === 'high' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>{d.priority}</span>
                    <p className="text-xs text-gray-400 mt-1">ETA: {d.eta}</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full bg-orange-500" style={{ width: `${d.progress}%` }} />
                </div>
                <p className="text-xs text-gray-400 mt-1">{d.driver} · {d.progress}% complete</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Driver Status</h3>
          <div className="space-y-2">
            {drivers.map(d => (
              <div key={d.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${d.status === 'on_route' ? 'bg-orange-400' : d.status === 'available' ? 'bg-emerald-400' : 'bg-gray-300'}`} />
                  <div><p className="text-sm font-medium text-gray-900">{d.name}</p><p className="text-xs text-gray-500">{d.location}</p></div>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${d.status === 'on_route' ? 'bg-orange-50 text-orange-700' : d.status === 'available' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>{d.status.replace('_', ' ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
