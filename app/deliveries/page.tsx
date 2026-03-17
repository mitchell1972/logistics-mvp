'use client';
import { deliveries } from '../data/mockData';
const sc: Record<string, string> = { in_transit: 'bg-orange-50 text-orange-700', delivered: 'bg-emerald-50 text-emerald-700', pending: 'bg-gray-100 text-gray-600' };
export default function DeliveriesPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Deliveries</h1><p className="text-sm text-gray-500 mt-1">{deliveries.length} total deliveries</p></div>
        <button className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600">+ New Delivery</button>
      </div>
      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead><tr className="bg-gray-50 border-b">
            {['ID', 'Route', 'Driver', 'Priority', 'Progress', 'ETA', 'Status'].map(h => (
              <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {deliveries.map(d => (
              <tr key={d.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-mono font-medium text-gray-900">{d.id}</td>
                <td className="px-4 py-3"><p className="text-sm text-gray-900">{d.origin}</p><p className="text-xs text-gray-500">→ {d.destination}</p></td>
                <td className="px-4 py-3 text-sm text-gray-600">{d.driver}</td>
                <td className="px-4 py-3"><span className={`text-xs font-medium px-2 py-1 rounded-full ${d.priority === 'express' ? 'bg-red-50 text-red-700' : d.priority === 'high' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>{d.priority}</span></td>
                <td className="px-4 py-3 w-32">
                  <div className="w-full bg-gray-100 rounded-full h-2"><div className="h-2 rounded-full bg-orange-500" style={{ width: `${d.progress}%` }} /></div>
                  <p className="text-xs text-gray-400 mt-1">{d.progress}%</p>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">{d.eta}</td>
                <td className="px-4 py-3"><span className={`text-xs font-medium px-2 py-1 rounded-full ${sc[d.status]}`}>{d.status.replace('_', ' ')}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
