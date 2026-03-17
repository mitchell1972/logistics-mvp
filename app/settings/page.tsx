'use client';
export default function SettingsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>
      <div className="space-y-6 max-w-2xl">
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Fleet Configuration</h3>
          <div className="space-y-3">
            {[{ l: 'Company', v: 'FleetPulse Logistics' }, { l: 'Fleet Size', v: '8 vehicles' }, { l: 'GPS Refresh Rate', v: 'Every 30 seconds' }, { l: 'Auto-dispatch', v: 'Enabled' }].map(f => (
              <div key={f.l} className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{f.l}</span><span className="text-sm font-medium text-gray-900">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Notifications</h3>
          <div className="space-y-3">
            {[{ l: 'Delivery completed', v: 'Email + Push' }, { l: 'Driver off-route', v: 'Push + SMS' }, { l: 'ETA changes', v: 'Email' }, { l: 'Vehicle maintenance due', v: 'Email' }].map(f => (
              <div key={f.l} className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{f.l}</span><span className="text-sm font-medium text-gray-900">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Integrations</h3>
          <div className="grid grid-cols-2 gap-3">
            {['Google Maps API', 'Twilio SMS', 'Stripe Payments', 'QuickBooks', 'Samsara ELD', 'Slack'].map(i => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">{i}</span>
                <span className="text-xs text-emerald-600 font-medium">Connected</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
