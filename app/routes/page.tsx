'use client';
import { routes } from '../data/mockData';
export default function RoutesPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Routes</h1><p className="text-sm text-gray-500 mt-1">{routes.length} active routes</p></div>
        <button className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600">+ New Route</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {routes.map(r => (
          <div key={r.id} className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">{r.name}</h3>
            <p className="text-xs text-gray-500 mb-4">{r.from} → {r.to}</p>
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="text-center p-2 bg-gray-50 rounded-lg"><p className="text-sm font-bold text-gray-900">{r.distance}</p><p className="text-xs text-gray-500">Distance</p></div>
              <div className="text-center p-2 bg-gray-50 rounded-lg"><p className="text-sm font-bold text-gray-900">{r.avgTime}</p><p className="text-xs text-gray-500">Avg Time</p></div>
              <div className="text-center p-2 bg-gray-50 rounded-lg"><p className="text-sm font-bold text-orange-600">{r.deliveries}</p><p className="text-xs text-gray-500">Deliveries</p></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-emerald-50 text-emerald-700">{r.status}</span>
              <button className="text-xs text-orange-600 font-medium hover:underline">Optimize →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
