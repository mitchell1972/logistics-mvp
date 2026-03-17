'use client';
import { deliveries } from '../data/mockData';
export default function TrackingPage() {
  const active = deliveries.filter(d => d.status === 'in_transit');
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Live Tracking</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border overflow-hidden">
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 h-96 flex items-center justify-center relative">
              <div className="text-center">
                <div className="text-5xl mb-3">🗺️</div>
                <p className="text-sm font-medium text-slate-600">Live Map View</p>
                <p className="text-xs text-slate-400 mt-1">Real-time GPS tracking would render here</p>
              </div>
              {active.map((d, i) => (
                <div key={d.id} className="absolute bg-white rounded-lg shadow-lg p-2 text-xs" style={{ top: `${20 + i * 22}%`, left: `${15 + i * 18}%` }}>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    <span className="font-medium">{d.id}</span>
                  </div>
                  <p className="text-gray-500 mt-0.5">{d.driver}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-700">Active Shipments</h3>
          {active.map(d => (
            <div key={d.id} className="bg-white rounded-xl border p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-mono font-bold text-gray-900">{d.id}</span>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${d.priority === 'express' ? 'bg-red-50 text-red-700' : d.priority === 'high' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>{d.priority}</span>
              </div>
              <p className="text-xs text-gray-500 mb-1">{d.origin} → {d.destination}</p>
              <p className="text-xs text-gray-500 mb-2">Driver: {d.driver}</p>
              <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                <div className="h-2 rounded-full bg-orange-500" style={{ width: `${d.progress}%` }} />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>{d.progress}%</span><span>ETA: {d.eta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
