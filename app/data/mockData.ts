export const deliveries = [
  { id: 'DEL-001', origin: 'Los Angeles, CA', destination: 'Phoenix, AZ', status: 'in_transit' as const, driver: 'Carlos Mendez', eta: '2:30 PM', progress: 65, priority: 'high' as const },
  { id: 'DEL-002', origin: 'Chicago, IL', destination: 'Detroit, MI', status: 'in_transit' as const, driver: 'Sarah Johnson', eta: '4:15 PM', progress: 40, priority: 'normal' as const },
  { id: 'DEL-003', origin: 'New York, NY', destination: 'Boston, MA', status: 'delivered' as const, driver: 'Mike Thompson', eta: 'Delivered', progress: 100, priority: 'normal' as const },
  { id: 'DEL-004', origin: 'Dallas, TX', destination: 'Houston, TX', status: 'in_transit' as const, driver: 'James Lee', eta: '1:45 PM', progress: 78, priority: 'express' as const },
  { id: 'DEL-005', origin: 'Seattle, WA', destination: 'Portland, OR', status: 'pending' as const, driver: 'Ana Garcia', eta: 'Tomorrow', progress: 0, priority: 'normal' as const },
  { id: 'DEL-006', origin: 'Miami, FL', destination: 'Atlanta, GA', status: 'in_transit' as const, driver: 'David Wilson', eta: '6:00 PM', progress: 25, priority: 'high' as const },
  { id: 'DEL-007', origin: 'Denver, CO', destination: 'Salt Lake City, UT', status: 'delivered' as const, driver: 'Lisa Brown', eta: 'Delivered', progress: 100, priority: 'normal' as const },
  { id: 'DEL-008', origin: 'San Francisco, CA', destination: 'Las Vegas, NV', status: 'pending' as const, driver: 'Unassigned', eta: 'Mar 19', progress: 0, priority: 'normal' as const },
];

export const drivers = [
  { id: 1, name: 'Carlos Mendez', status: 'on_route' as const, deliveries: 234, rating: 4.9, vehicle: 'Freightliner Cascadia', location: 'I-10, near Quartzsite, AZ' },
  { id: 2, name: 'Sarah Johnson', status: 'on_route' as const, deliveries: 189, rating: 4.8, vehicle: 'Kenworth T680', location: 'I-94, near Kalamazoo, MI' },
  { id: 3, name: 'Mike Thompson', status: 'available' as const, deliveries: 312, rating: 4.7, vehicle: 'Peterbilt 579', location: 'Boston Hub' },
  { id: 4, name: 'James Lee', status: 'on_route' as const, deliveries: 156, rating: 4.9, vehicle: 'Volvo VNL', location: 'I-45, near Corsicana, TX' },
  { id: 5, name: 'Ana Garcia', status: 'available' as const, deliveries: 98, rating: 4.6, vehicle: 'International LT', location: 'Seattle Hub' },
  { id: 6, name: 'David Wilson', status: 'on_route' as const, deliveries: 267, rating: 4.8, vehicle: 'Mack Anthem', location: 'I-75, near Valdosta, GA' },
  { id: 7, name: 'Lisa Brown', status: 'off_duty' as const, deliveries: 201, rating: 4.7, vehicle: 'Kenworth W990', location: 'Denver Hub' },
  { id: 8, name: 'Robert Chen', status: 'available' as const, deliveries: 145, rating: 4.5, vehicle: 'Freightliner M2', location: 'Dallas Hub' },
];

export const routes = [
  { id: 1, name: 'West Coast Express', from: 'Los Angeles', to: 'Seattle', distance: '1,135 mi', avgTime: '18h', deliveries: 12, status: 'active' as const },
  { id: 2, name: 'Midwest Corridor', from: 'Chicago', to: 'Detroit', distance: '282 mi', avgTime: '4.5h', deliveries: 24, status: 'active' as const },
  { id: 3, name: 'Northeast Route', from: 'New York', to: 'Boston', distance: '215 mi', avgTime: '3.5h', deliveries: 31, status: 'active' as const },
  { id: 4, name: 'Texas Triangle', from: 'Dallas', to: 'Houston', distance: '239 mi', avgTime: '3.5h', deliveries: 18, status: 'active' as const },
  { id: 5, name: 'Southeast Corridor', from: 'Miami', to: 'Atlanta', distance: '662 mi', avgTime: '10h', deliveries: 15, status: 'active' as const },
  { id: 6, name: 'Mountain Route', from: 'Denver', to: 'Salt Lake City', distance: '525 mi', avgTime: '8h', deliveries: 8, status: 'active' as const },
];

export const stats = { activeDeliveries: 4, totalDrivers: 8, onTimeRate: 94.2, totalDeliveries: 1602, revenue: 2450000, avgDeliveryTime: 6.8 };
