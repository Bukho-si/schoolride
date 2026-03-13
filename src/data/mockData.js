// SchoolRide Mock Data

export const vehicles = [
  { id: 'veh-001', type: 'Toyota HiAce', licensePlate: 'GP 234 ABC', capacity: 14, status: 'online', year: 2023, color: 'White', assignedDriver: 'drv-001', lastService: '2026-02-15', mileage: 45200 },
  { id: 'veh-002', type: 'Mercedes Sprinter', licensePlate: 'GP 567 DEF', capacity: 18, status: 'online', year: 2024, color: 'Silver', assignedDriver: 'drv-002', lastService: '2026-01-28', mileage: 32100 },
  { id: 'veh-003', type: 'VW Crafter', licensePlate: 'GP 890 GHI', capacity: 16, status: 'maintenance', year: 2022, color: 'White', assignedDriver: 'drv-003', lastService: '2026-03-05', mileage: 68400 },
  { id: 'veh-004', type: 'Toyota Quantum', licensePlate: 'GP 123 JKL', capacity: 14, status: 'online', year: 2023, color: 'Grey', assignedDriver: 'drv-004', lastService: '2026-02-20', mileage: 39800 },
  { id: 'veh-005', type: 'Iveco Daily', licensePlate: 'GP 456 MNO', capacity: 20, status: 'online', year: 2024, color: 'White', assignedDriver: 'drv-005', lastService: '2026-03-01', mileage: 28600 },
  { id: 'veh-006', type: 'Ford Transit', licensePlate: 'GP 789 PQR', capacity: 15, status: 'offline', year: 2021, color: 'Blue', assignedDriver: null, lastService: '2025-12-10', mileage: 82300 },
  { id: 'veh-007', type: 'Hyundai H1', licensePlate: 'GP 321 STU', capacity: 7, status: 'online', year: 2024, color: 'White', assignedDriver: 'drv-006', lastService: '2026-02-28', mileage: 18400 },
  { id: 'veh-008', type: 'Toyota Quantum', licensePlate: 'GP 654 VWX', capacity: 12, status: 'online', year: 2023, color: 'Silver', assignedDriver: 'drv-007', lastService: '2026-03-03', mileage: 22100 },
];

export const drivers = [
  {
    id: 'drv-001', name: 'James Mokoena', phone: '+27 82 345 6789', email: 'james.mokoena@email.com',
    vehicleId: 'veh-001', vehicle: 'Toyota HiAce (14-seater)', licensePlate: 'GP 234 ABC',
    rating: 4.8, status: 'active', avatar: '👨🏾‍✈️', totalTrips: 342, studentsAssigned: 12,
    route: 'Route A - Sandton to Bryanston',
    operatingArea: 'Sandton, Bryanston, Rivonia',
    associatedSchool: 'sch-001', verificationStatus: 'school-associated',
  },
  {
    id: 'drv-002', name: 'Sarah Ndlovu', phone: '+27 83 456 7890', email: 'sarah.ndlovu@email.com',
    vehicleId: 'veh-002', vehicle: 'Mercedes Sprinter (18-seater)', licensePlate: 'GP 567 DEF',
    rating: 4.9, status: 'active', avatar: '👩🏾‍✈️', totalTrips: 289, studentsAssigned: 15,
    route: 'Route B - Randburg to Fourways',
    operatingArea: 'Randburg, Fourways, Lonehill',
    associatedSchool: 'sch-003', verificationStatus: 'school-associated',
  },
  {
    id: 'drv-003', name: 'Peter van Wyk', phone: '+27 84 567 8901', email: 'peter.vanwyk@email.com',
    vehicleId: 'veh-003', vehicle: 'VW Crafter (16-seater)', licensePlate: 'GP 890 GHI',
    rating: 4.6, status: 'inactive', avatar: '👨‍✈️', totalTrips: 156, studentsAssigned: 0,
    route: 'Unassigned',
    operatingArea: 'Johannesburg Central, Parktown',
    associatedSchool: null, verificationStatus: 'independent',
  },
  {
    id: 'drv-004', name: 'Lindiwe Dlamini', phone: '+27 85 678 9012', email: 'lindiwe.dlamini@email.com',
    vehicleId: 'veh-004', vehicle: 'Toyota Quantum (14-seater)', licensePlate: 'GP 123 JKL',
    rating: 4.7, status: 'active', avatar: '👩🏾‍✈️', totalTrips: 201, studentsAssigned: 11,
    route: 'Route C - Midrand to Centurion',
    operatingArea: 'Midrand, Centurion, Halfway House',
    associatedSchool: 'sch-004', verificationStatus: 'school-associated',
  },
  {
    id: 'drv-005', name: 'Thabo Molefe', phone: '+27 86 789 0123', email: 'thabo.molefe@email.com',
    vehicleId: 'veh-005', vehicle: 'Iveco Daily (20-seater)', licensePlate: 'GP 456 MNO',
    rating: 4.5, status: 'on-trip', avatar: '👨🏾‍✈️', totalTrips: 178, studentsAssigned: 18,
    route: 'Route D - Pretoria East to Waterkloof',
    operatingArea: 'Pretoria East, Waterkloof, Menlyn',
    associatedSchool: null, verificationStatus: 'independent',
  },
  {
    id: 'drv-006', name: 'Sipho Mahlangu', phone: '+27 87 890 1234', email: 'sipho.m@email.com',
    vehicleId: 'veh-007', vehicle: 'Hyundai H1 (7-seater)', licensePlate: 'GP 321 STU',
    rating: 4.9, status: 'active', avatar: '👨🏾‍✈️', totalTrips: 112, studentsAssigned: 6,
    route: 'Route E - Randburg to SPARK',
    operatingArea: 'Randburg, Northgate, Fairland',
    associatedSchool: 'sch-007', verificationStatus: 'school-associated',
  },
  {
    id: 'drv-007', name: 'Mandla Sithole', phone: '+27 88 901 2345', email: 'mandla.s@email.com',
    vehicleId: 'veh-008', vehicle: 'Toyota Quantum (12-seater)', licensePlate: 'GP 654 VWX',
    rating: 4.4, status: 'active', avatar: '👨🏾‍✈️', totalTrips: 89, studentsAssigned: 9,
    route: 'Route F - Fourways to Northcliff',
    operatingArea: 'Fourways, Northcliff, Linden',
    associatedSchool: null, verificationStatus: 'independent',
  },
];

export const parents = [
  { id: 'par-001', name: 'Nomsa Khumalo', phone: '+27 72 111 2222', email: 'nomsa.k@email.com', avatar: '👩🏾', address: '24 Rivonia Rd, Sandton', children: ['std-001', 'std-002'], assignedDriver: 'drv-001' },
  { id: 'par-002', name: 'David Smith', phone: '+27 73 222 3333', email: 'david.s@email.com', avatar: '👨', address: '8 Main St, Randburg', children: ['std-003'], assignedDriver: 'drv-002' },
  { id: 'par-003', name: 'Fatima Hassan', phone: '+27 74 333 4444', email: 'fatima.h@email.com', avatar: '👩🏽', address: '15 Bryanston Dr, Bryanston', children: ['std-004', 'std-005'], assignedDriver: 'drv-001' },
  { id: 'par-004', name: 'Siphiwe Zulu', phone: '+27 75 444 5555', email: 'siphiwe.z@email.com', avatar: '👨🏾', address: '42 Ashlea Gardens, Midrand', children: ['std-006'], assignedDriver: 'drv-004' },
  { id: 'par-005', name: 'Michelle du Plessis', phone: '+27 76 555 6666', email: 'michelle.dp@email.com', avatar: '👩', address: '3 Atterbury Rd, Menlyn', children: ['std-007', 'std-008'], assignedDriver: 'drv-005' },
  { id: 'par-006', name: 'Andile Nkosi', phone: '+27 77 666 7777', email: 'andile.n@email.com', avatar: '👨🏾', address: '67 Lonehill Blvd, Fourways', children: ['std-009'], assignedDriver: 'drv-002' },
];

export const students = [
  {
    id: 'std-001', name: 'Lebo Khumalo', grade: 'Grade 5', school: 'Bryanston Primary', schoolId: 'sch-001',
    parentId: 'par-001', driverId: 'drv-001', avatar: '👧🏾', pickupAddress: '24 Rivonia Rd, Sandton',
    pickupCoords: { lat: -26.1076, lng: 28.0567 },
    pickupSchedule: { type: 'weekly', times: { monday: '14:00', tuesday: '15:30', wednesday: '14:00', thursday: '15:30', friday: '13:00' } },
    overrides: [{ date: '2026-03-11', pickupTime: '16:00', reason: 'Soccer practice', updatedBy: 'parent' }],
  },
  {
    id: 'std-002', name: 'Thandi Khumalo', grade: 'Grade 3', school: 'Bryanston Primary', schoolId: 'sch-001',
    parentId: 'par-001', driverId: 'drv-001', avatar: '👦🏾', pickupAddress: '24 Rivonia Rd, Sandton',
    pickupCoords: { lat: -26.1076, lng: 28.0567 },
    pickupSchedule: { type: 'same', time: '13:30' },
    overrides: [],
  },
  {
    id: 'std-003', name: 'Jack Smith', grade: 'Grade 7', school: 'Fourways High', schoolId: 'sch-003',
    parentId: 'par-002', driverId: 'drv-002', avatar: '👦', pickupAddress: '8 Main St, Randburg',
    pickupCoords: { lat: -26.0960, lng: 28.0000 },
    pickupSchedule: { type: 'same', time: '14:30' },
    overrides: [],
  },
  {
    id: 'std-004', name: 'Aisha Hassan', grade: 'Grade 4', school: 'Bryanston Primary', schoolId: 'sch-001',
    parentId: 'par-003', driverId: 'drv-001', avatar: '👧🏽', pickupAddress: '15 Bryanston Dr, Bryanston',
    pickupCoords: { lat: -26.0600, lng: 28.0230 },
    pickupSchedule: { type: 'weekly', times: { monday: '14:00', tuesday: '14:00', wednesday: '15:00', thursday: '14:00', friday: '13:00' } },
    overrides: [{ date: '2026-03-11', pickupTime: '15:30', reason: 'Art class extended', updatedBy: 'parent' }],
  },
  {
    id: 'std-005', name: 'Yusuf Hassan', grade: 'Grade 1', school: 'Bryanston Primary', schoolId: 'sch-001',
    parentId: 'par-003', driverId: 'drv-001', avatar: '👦🏽', pickupAddress: '15 Bryanston Dr, Bryanston',
    pickupCoords: { lat: -26.0600, lng: 28.0230 },
    pickupSchedule: { type: 'same', time: '13:30' },
    overrides: [],
  },
  {
    id: 'std-006', name: 'Zanele Zulu', grade: 'Grade 6', school: 'Centurion Academy', schoolId: 'sch-004',
    parentId: 'par-004', driverId: 'drv-004', avatar: '👧🏾', pickupAddress: '42 Ashlea Gardens, Midrand',
    pickupCoords: { lat: -25.9553, lng: 28.1268 },
    pickupSchedule: { type: 'same', time: '14:00' },
    overrides: [],
  },
  {
    id: 'std-007', name: 'Emma du Plessis', grade: 'Grade 8', school: 'Waterkloof High', schoolId: 'sch-005',
    parentId: 'par-005', driverId: 'drv-005', avatar: '👧', pickupAddress: '3 Atterbury Rd, Menlyn',
    pickupCoords: { lat: -25.7879, lng: 28.2942 },
    pickupSchedule: { type: 'weekly', times: { monday: '14:30', tuesday: '14:30', wednesday: '14:30', thursday: '16:00', friday: '13:30' } },
    overrides: [],
  },
  {
    id: 'std-008', name: 'Liam du Plessis', grade: 'Grade 5', school: 'Waterkloof Primary', schoolId: 'sch-006',
    parentId: 'par-005', driverId: 'drv-005', avatar: '👦', pickupAddress: '3 Atterbury Rd, Menlyn',
    pickupCoords: { lat: -25.7879, lng: 28.2942 },
    pickupSchedule: { type: 'same', time: '14:00' },
    overrides: [{ date: '2026-03-10', pickupTime: '15:00', reason: 'Cricket practice', updatedBy: 'driver' }],
  },
  {
    id: 'std-009', name: 'Bongani Nkosi', grade: 'Grade 9', school: 'Fourways High', schoolId: 'sch-003',
    parentId: 'par-006', driverId: 'drv-002', avatar: '👦🏾', pickupAddress: '67 Lonehill Blvd, Fourways',
    pickupCoords: { lat: -26.0274, lng: 28.0106 },
    pickupSchedule: { type: 'same', time: '14:30' },
    overrides: [],
  },
];

// Helper: get today's pickup time for a student using override logic
export function getTodayPickupTime(student) {
  const today = new Date().toISOString().split('T')[0];
  const todayOverride = student.overrides?.find(o => o.date === today);
  if (todayOverride) return { time: todayOverride.pickupTime, source: 'override', reason: todayOverride.reason, updatedBy: todayOverride.updatedBy };
  if (student.pickupSchedule?.type === 'same') return { time: student.pickupSchedule.time, source: 'schedule' };
  if (student.pickupSchedule?.type === 'weekly') {
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayName = dayNames[new Date().getDay()];
    return { time: student.pickupSchedule.times?.[dayName] || '14:00', source: 'weekly' };
  }
  return { time: '14:00', source: 'default' };
}

export const routes = [
  {
    id: 'route-a', name: 'Route A - Sandton to Bryanston',
    driver: 'drv-001', vehicleId: 'veh-001',
    stops: ['Sandton City Mall', 'Rivonia Junction', 'Bryanston Primary', 'Bryanston High'],
    students: ['std-001', 'std-002', 'std-004', 'std-005'],
    destinationSchool: 'Bryanston Primary', distance: '18 km', estimatedTime: '35 min', status: 'completed',
  },
  {
    id: 'route-b', name: 'Route B - Randburg to Fourways',
    driver: 'drv-002', vehicleId: 'veh-002',
    stops: ['Randburg Square', 'Lonehill', 'Fourways Mall', 'Fourways High'],
    students: ['std-003', 'std-009'],
    destinationSchool: 'Fourways High', distance: '22 km', estimatedTime: '40 min', status: 'in-progress',
  },
  {
    id: 'route-c', name: 'Route C - Midrand to Centurion',
    driver: 'drv-004', vehicleId: 'veh-004',
    stops: ['Mall of Africa', 'Halfway House', 'Centurion Mall', 'Centurion Academy'],
    students: ['std-006'],
    destinationSchool: 'Centurion Academy', distance: '25 km', estimatedTime: '45 min', status: 'scheduled',
  },
  {
    id: 'route-d', name: 'Route D - Pretoria East to Waterkloof',
    driver: 'drv-005', vehicleId: 'veh-005',
    stops: ['Menlyn Park', 'Garsfontein', 'Waterkloof Primary', 'Waterkloof High'],
    students: ['std-007', 'std-008'],
    destinationSchool: 'Waterkloof High', distance: '15 km', estimatedTime: '30 min', status: 'in-progress',
  },
];

export const trips = [
  { id: 'trip-001', date: '2026-03-11', route: 'route-a', driver: 'drv-001', type: 'morning', status: 'completed', departureTime: '06:30', arrivalTime: '07:05', studentsPickedUp: 4, studentsDroppedOff: 4 },
  { id: 'trip-002', date: '2026-03-11', route: 'route-b', driver: 'drv-002', type: 'morning', status: 'in-progress', departureTime: '06:45', arrivalTime: null, studentsPickedUp: 2, studentsDroppedOff: 0 },
  { id: 'trip-003', date: '2026-03-11', route: 'route-d', driver: 'drv-005', type: 'morning', status: 'in-progress', departureTime: '06:50', arrivalTime: null, studentsPickedUp: 1, studentsDroppedOff: 0 },
  { id: 'trip-004', date: '2026-03-10', route: 'route-a', driver: 'drv-001', type: 'afternoon', status: 'completed', departureTime: '14:30', arrivalTime: '15:10', studentsPickedUp: 4, studentsDroppedOff: 4 },
  { id: 'trip-005', date: '2026-03-10', route: 'route-c', driver: 'drv-004', type: 'morning', status: 'completed', departureTime: '06:30', arrivalTime: '07:15', studentsPickedUp: 1, studentsDroppedOff: 1 },
];

export const notifications = [
  { id: 'notif-001', type: 'pickup', title: 'Child picked up', message: 'Lebo Khumalo has been picked up by James Mokoena', timestamp: '2026-03-11T06:35:00', read: false, for: ['par-001', 'admin'] },
  { id: 'notif-002', type: 'delay', title: 'Route delay', message: 'Route B is experiencing a 10-minute delay due to traffic', timestamp: '2026-03-11T07:00:00', read: false, for: ['par-002', 'par-006', 'admin'] },
  { id: 'notif-003', type: 'arrival', title: 'Arrived at school', message: 'All students on Route A have been dropped off at Bryanston Primary', timestamp: '2026-03-11T07:05:00', read: true, for: ['par-001', 'par-003', 'admin'] },
  { id: 'notif-004', type: 'alert', title: 'Vehicle maintenance due', message: 'Toyota HiAce (GP 234 ABC) is due for maintenance on 15 March', timestamp: '2026-03-10T16:00:00', read: true, for: ['drv-001', 'admin'] },
  { id: 'notif-005', type: 'info', title: 'New parent registered', message: 'A new parent, Andile Nkosi, has been registered on the system', timestamp: '2026-03-10T09:30:00', read: true, for: ['admin'] },
  { id: 'notif-006', type: 'pickup', title: 'Child picked up', message: 'Jack Smith has been picked up by Sarah Ndlovu', timestamp: '2026-03-11T06:50:00', read: false, for: ['par-002', 'admin'] },
];

export const stats = {
  totalStudents: 9, totalDrivers: 7, activeDrivers: 5, totalParents: 6,
  totalRoutes: 4, totalVehicles: 8, vehiclesOnline: 5, tripsToday: 3,
  tripsCompleted: 1, onTimePercentage: 94, averageRating: 4.7, totalTripsThisMonth: 87,
};

export const revenueData = [
  { month: 'Sep', revenue: 45000 }, { month: 'Oct', revenue: 52000 }, { month: 'Nov', revenue: 48000 },
  { month: 'Dec', revenue: 31000 }, { month: 'Jan', revenue: 55000 }, { month: 'Feb', revenue: 58000 },
  { month: 'Mar', revenue: 62000 },
];

export const tripsByDay = [
  { day: 'Mon', trips: 14 }, { day: 'Tue', trips: 16 }, { day: 'Wed', trips: 15 },
  { day: 'Thu', trips: 14 }, { day: 'Fri', trips: 12 },
];

export const livePositions = [
  { vehicleId: 'veh-001', driverId: 'drv-001', routeId: 'route-a', lat: -26.1076, lng: 28.0567, speed: 0, heading: 'N', lastUpdate: '2026-03-11T07:05:00', status: 'parked', nextStop: 'Trip completed' },
  { vehicleId: 'veh-002', driverId: 'drv-002', routeId: 'route-b', lat: -26.0274, lng: 28.0106, speed: 42, heading: 'NE', lastUpdate: '2026-03-11T07:12:00', status: 'moving', nextStop: 'Fourways High' },
  { vehicleId: 'veh-004', driverId: 'drv-004', routeId: 'route-c', lat: -25.9553, lng: 28.1268, speed: 0, heading: 'E', lastUpdate: '2026-03-11T06:55:00', status: 'stopped', nextStop: 'Centurion Academy' },
  { vehicleId: 'veh-005', driverId: 'drv-005', routeId: 'route-d', lat: -25.7879, lng: 28.2942, speed: 35, heading: 'S', lastUpdate: '2026-03-11T07:10:00', status: 'moving', nextStop: 'Waterkloof Primary' },
];

// Schools data — Gauteng schools with bell times and driver associations
export const schools = [
  {
    id: 'sch-001', name: 'Bryanston Primary', address: '90 Bryanston Dr, Bryanston', province: 'Gauteng',
    lat: -26.0570, lng: 28.0210, phone: '+27 11 463 1001', principal: 'Mrs van der Merwe', avatar: '🏫',
    grades: ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7'],
    bellTimes: {
      'Grade R': '12:30', 'Grade 1': '13:00', 'Grade 2': '13:00', 'Grade 3': '13:30',
      'Grade 4': '14:00', 'Grade 5': '14:00', 'Grade 6': '14:00', 'Grade 7': '14:30',
    },
    associatedDrivers: ['drv-001'],
  },
  {
    id: 'sch-002', name: 'Bryanston High', address: '30 Curzon Rd, Bryanston', province: 'Gauteng',
    lat: -26.0610, lng: 28.0240, phone: '+27 11 463 1002', principal: 'Mr Thompson', avatar: '🏫',
    grades: ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    bellTimes: {
      'Grade 8': '14:30', 'Grade 9': '14:30', 'Grade 10': '15:00', 'Grade 11': '15:00', 'Grade 12': '15:00',
    },
    associatedDrivers: [],
  },
  {
    id: 'sch-003', name: 'Fourways High', address: '10 Fourways Blvd, Fourways', province: 'Gauteng',
    lat: -26.0190, lng: 28.0100, phone: '+27 11 467 1003', principal: 'Mrs Ndaba', avatar: '🏫',
    grades: ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    bellTimes: {
      'Grade 8': '14:15', 'Grade 9': '14:15', 'Grade 10': '14:45', 'Grade 11': '14:45', 'Grade 12': '15:00',
    },
    associatedDrivers: ['drv-002'],
  },
  {
    id: 'sch-004', name: 'Centurion Academy', address: '25 Lenchen Ave, Centurion', province: 'Gauteng',
    lat: -25.8560, lng: 28.1890, phone: '+27 12 663 1004', principal: 'Mr Pretorius', avatar: '🏫',
    grades: ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7'],
    bellTimes: {
      'Grade R': '12:30', 'Grade 1': '13:00', 'Grade 2': '13:00', 'Grade 3': '13:30',
      'Grade 4': '14:00', 'Grade 5': '14:00', 'Grade 6': '14:00', 'Grade 7': '14:30',
    },
    associatedDrivers: ['drv-004'],
  },
  {
    id: 'sch-005', name: 'Waterkloof High', address: '1 Grunewald St, Waterkloof', province: 'Gauteng',
    lat: -25.7830, lng: 28.2300, phone: '+27 12 460 1005', principal: 'Mrs Botha', avatar: '🏫',
    grades: ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    bellTimes: {
      'Grade 8': '14:15', 'Grade 9': '14:15', 'Grade 10': '14:45', 'Grade 11': '14:45', 'Grade 12': '15:00',
    },
    associatedDrivers: [],
  },
  {
    id: 'sch-006', name: 'Waterkloof Primary', address: '15 Francis Baard, Waterkloof', province: 'Gauteng',
    lat: -25.7860, lng: 28.2250, phone: '+27 12 460 1006', principal: 'Mr Naidoo', avatar: '🏫',
    grades: ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7'],
    bellTimes: {
      'Grade R': '12:30', 'Grade 1': '13:00', 'Grade 2': '13:00', 'Grade 3': '13:30',
      'Grade 4': '14:00', 'Grade 5': '14:00', 'Grade 6': '14:00', 'Grade 7': '14:30',
    },
    associatedDrivers: [],
  },
  {
    id: 'sch-007', name: 'SPARK Randburg', address: '120 Republic Rd, Randburg', province: 'Gauteng',
    lat: -26.0890, lng: 28.0020, phone: '+27 11 886 5001', principal: 'Mrs Pillay', avatar: '✨',
    grades: ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7'],
    bellTimes: {
      'Grade R': '12:00', 'Grade 1': '13:00', 'Grade 2': '13:00', 'Grade 3': '13:30',
      'Grade 4': '14:00', 'Grade 5': '14:00', 'Grade 6': '14:00', 'Grade 7': '14:30',
    },
    associatedDrivers: ['drv-006'],
  },
  {
    id: 'sch-008', name: 'Curro Aurora', address: '1 Aurora Dr, Randburg', province: 'Gauteng',
    lat: -26.0750, lng: 28.0050, phone: '+27 11 475 0200', principal: 'Mr Erasmus', avatar: '🎓',
    grades: ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    bellTimes: {
      'Grade R': '12:30', 'Grade 1': '13:00', 'Grade 2': '13:00', 'Grade 3': '13:30',
      'Grade 4': '14:00', 'Grade 5': '14:00', 'Grade 6': '14:00', 'Grade 7': '14:30',
      'Grade 8': '14:30', 'Grade 9': '14:30', 'Grade 10': '15:00', 'Grade 11': '15:00', 'Grade 12': '15:00',
    },
    associatedDrivers: [],
  },
  {
    id: 'sch-009', name: 'St Stithians', address: '40 Peter Pl, Lonehill', province: 'Gauteng',
    lat: -26.0300, lng: 28.0150, phone: '+27 11 741 1700', principal: 'Rev Memory Chikosi', avatar: '⛪',
    grades: ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    bellTimes: {
      'Grade R': '12:00', 'Grade 1': '13:00', 'Grade 2': '13:00', 'Grade 3': '13:00',
      'Grade 4': '14:00', 'Grade 5': '14:00', 'Grade 6': '14:00', 'Grade 7': '14:00',
      'Grade 8': '14:30', 'Grade 9': '14:30', 'Grade 10': '15:00', 'Grade 11': '15:00', 'Grade 12': '15:00',
    },
    associatedDrivers: [],
  },
  {
    id: 'sch-010', name: 'Redhill School', address: '15 Summit Rd, Morningside', province: 'Gauteng',
    lat: -26.0520, lng: 28.0700, phone: '+27 11 783 8600', principal: 'Mr Sobhee', avatar: '🔴',
    grades: ['Grade R', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    bellTimes: {
      'Grade R': '12:30', 'Grade 1': '13:00', 'Grade 2': '13:00', 'Grade 3': '13:30',
      'Grade 4': '14:00', 'Grade 5': '14:00', 'Grade 6': '14:00', 'Grade 7': '14:30',
      'Grade 8': '14:30', 'Grade 9': '14:30', 'Grade 10': '15:00', 'Grade 11': '15:00', 'Grade 12': '15:00',
    },
    associatedDrivers: [],
  },
  {
    id: 'sch-011', name: 'Parktown Boys High', address: '1 Parktown Ave, Parktown', province: 'Gauteng',
    lat: -26.1730, lng: 28.0480, phone: '+27 11 484 1920', principal: 'Mr Sobey', avatar: '🏛️',
    grades: ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    bellTimes: {
      'Grade 8': '14:30', 'Grade 9': '14:30', 'Grade 10': '14:30', 'Grade 11': '15:00', 'Grade 12': '15:00',
    },
    associatedDrivers: [],
  },
  {
    id: 'sch-012', name: 'Northcliff High', address: '51 Fairway Ave, Northcliff', province: 'Gauteng',
    lat: -26.1450, lng: 27.9700, phone: '+27 11 782 2902', principal: 'Mrs Lombard', avatar: '🏔️',
    grades: ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
    bellTimes: {
      'Grade 8': '14:15', 'Grade 9': '14:15', 'Grade 10': '14:45', 'Grade 11': '14:45', 'Grade 12': '15:00',
    },
    associatedDrivers: ['drv-007'],
  },
];

// Helper: get bell time for a given school & grade
export function getSchoolBellTime(schoolId, grade) {
  const school = schools.find(s => s.id === schoolId);
  return school?.bellTimes?.[grade] || '14:00';
}

// School Announcements
export const schoolAnnouncements = [
  {
    id: 'ann-001', schoolId: 'sch-001', title: '⚠️ Early closing today',
    message: 'All grades dismiss at 13:00 due to staff training.',
    timestamp: '2026-03-11T06:00:00', priority: 'high',
  },
  {
    id: 'ann-002', schoolId: 'sch-001', title: 'Sports Day Friday',
    message: 'Reminder: Annual sports day this Friday. School closes at 12:00. All students must be collected by 12:30.',
    timestamp: '2026-03-10T14:00:00', priority: 'medium',
  },
  {
    id: 'ann-003', schoolId: 'sch-003', title: 'Timetable change next week',
    message: 'Grade 8 and 9 will have adjusted timetables from Monday. Please note new dismissal at 15:00.',
    timestamp: '2026-03-10T09:00:00', priority: 'medium',
  },
  {
    id: 'ann-004', schoolId: 'sch-007', title: 'Transport safety update',
    message: 'Parents are reminded to update contact details. Drivers will verify child identity at pickup points.',
    timestamp: '2026-03-09T11:00:00', priority: 'low',
  },
  {
    id: 'ann-005', schoolId: 'sch-001', title: 'Parent meeting notice',
    message: 'Grade 4-7 parent meeting scheduled for 20 March at 17:30 in the school hall.',
    timestamp: '2026-03-08T08:00:00', priority: 'medium',
  },
];

// Transport Requests
export const transportRequests = [
  {
    id: 'req-001', parentId: 'par-001', childId: 'std-001', childName: 'Lebo Khumalo',
    schoolId: 'sch-001', school: 'Bryanston Primary', pickupArea: 'Sandton',
    returnTrip: true, status: 'active', notes: 'Morning and afternoon transport needed',
    createdAt: '2026-03-05T10:00:00',
  },
  {
    id: 'req-002', parentId: 'par-002', childId: 'std-003', childName: 'Jack Smith',
    schoolId: 'sch-003', school: 'Fourways High', pickupArea: 'Randburg',
    returnTrip: true, status: 'matched', driverId: 'drv-002',
    notes: 'Available from term 2', createdAt: '2026-03-06T12:00:00',
  },
  {
    id: 'req-003', parentId: 'par-006', childId: 'std-009', childName: 'Bongani Nkosi',
    schoolId: 'sch-003', school: 'Fourways High', pickupArea: 'Lonehill',
    returnTrip: false, status: 'pending', notes: 'Morning only, child walks home',
    createdAt: '2026-03-08T08:30:00',
  },
  {
    id: 'req-004', parentId: 'par-004', childId: 'std-006', childName: 'Zanele Zulu',
    schoolId: 'sch-004', school: 'Centurion Academy', pickupArea: 'Midrand',
    returnTrip: true, status: 'active', notes: 'Requires afternoon transport only on Mondays and Wednesdays',
    createdAt: '2026-03-07T15:00:00',
  },
  {
    id: 'req-005', parentId: 'par-005', childId: 'std-007', childName: 'Emma du Plessis',
    schoolId: 'sch-005', school: 'Waterkloof High', pickupArea: 'Menlyn',
    returnTrip: true, status: 'pending', notes: 'Need reliable daily transport', createdAt: '2026-03-09T09:00:00',
  },
];

// Simulated route coordinates for vehicle animation (Route A: Sandton to Bryanston)
export const simulatedRoute = [
  { lat: -26.1076, lng: 28.0567 }, { lat: -26.1050, lng: 28.0530 },
  { lat: -26.1020, lng: 28.0490 }, { lat: -26.0980, lng: 28.0450 },
  { lat: -26.0940, lng: 28.0420 }, { lat: -26.0900, lng: 28.0400 },
  { lat: -26.0860, lng: 28.0370 }, { lat: -26.0820, lng: 28.0340 },
  { lat: -26.0780, lng: 28.0310 }, { lat: -26.0740, lng: 28.0290 },
  { lat: -26.0700, lng: 28.0270 }, { lat: -26.0660, lng: 28.0250 },
  { lat: -26.0620, lng: 28.0230 }, { lat: -26.0570, lng: 28.0210 },
];
