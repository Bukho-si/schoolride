import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { drivers, routes, students, vehicles, getTodayPickupTime, simulatedRoute } from '../../data/mockData';
import {
  MapPin, Users, Route, Navigation, Clock, CheckCircle,
  Truck, ChevronRight, Ruler, Fuel, Wallet, AlertTriangle, Receipt, Plus, Save
} from 'lucide-react';

const currentDriver = drivers[0];
const currentRoute = routes.find(r => r.driver === currentDriver.id);
const assignedStudents = students.filter(s => s.driverId === currentDriver.id);
const currentVehicle = vehicles.find(v => v.id === currentDriver.vehicleId);

// Calculate distance from driver's current position to next pickup
function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const driverPos = simulatedRoute[0]; // current position
const nextPickup = assignedStudents[0];
const distToNextPickup = nextPickup?.pickupCoords
  ? haversineDistance(driverPos.lat, driverPos.lng, nextPickup.pickupCoords.lat, nextPickup.pickupCoords.lng)
  : 0;

const fuelTracker = {
  tankCapacity: 80,
  currentLitres: 46,
  reserveLitres: 12,
  avgConsumptionKmPerLitre: 9.8,
  estimatedRangeKm: 451,
  weeklyFuelSpend: 1840,
  lastRefuel: {
    date: '2026-03-18',
    litres: 38,
    amount: 910,
    station: 'Engen Bryanston',
  },
  recentEntries: [
    { id: 'fuel-001', date: '2026-03-18', station: 'Engen Bryanston', litres: 38, amount: 910, status: 'submitted' },
    { id: 'fuel-002', date: '2026-03-15', station: 'Shell Sandton', litres: 32, amount: 768, status: 'approved' },
    { id: 'fuel-003', date: '2026-03-12', station: 'BP Rivonia', litres: 29, amount: 702, status: 'approved' },
  ],
};

const parentPaymentTracker = [
  {
    id: 'payment-001',
    parentName: 'Nomsa Khumalo',
    childName: 'Lebo Khumalo',
    dueDate: '2026-03-25',
    amount: 1850,
    status: 'paid',
    method: 'EFT',
  },
  {
    id: 'payment-002',
    parentName: 'Nomsa Khumalo',
    childName: 'Thandi Khumalo',
    dueDate: '2026-03-25',
    amount: 1650,
    status: 'paid',
    method: 'EFT',
  },
  {
    id: 'payment-003',
    parentName: 'Fatima Hassan',
    childName: 'Aisha Hassan',
    dueDate: '2026-03-25',
    amount: 1800,
    status: 'pending',
    method: 'Awaiting proof',
  },
  {
    id: 'payment-004',
    parentName: 'Fatima Hassan',
    childName: 'Yusuf Hassan',
    dueDate: '2026-03-25',
    amount: 1600,
    status: 'overdue',
    method: 'Not received',
  },
];

export default function DriverDashboard() {
  const [isOnline, setIsOnline] = useState(true);
  const [fuelEntries, setFuelEntries] = useState(fuelTracker.recentEntries);
  const [fuelLevel, setFuelLevel] = useState(fuelTracker.currentLitres);
  const [fuelForm, setFuelForm] = useState({
    station: '',
    litres: '',
    amount: '',
  });
  const [payments, setPayments] = useState(parentPaymentTracker);
  const [paymentForm, setPaymentForm] = useState({
    parentName: '',
    childName: '',
    dueDate: '',
    amount: '',
    method: '',
    status: 'pending',
  });

  const fuelPercentage = Math.round((fuelLevel / fuelTracker.tankCapacity) * 100);
  const paidPayments = payments.filter((payment) => payment.status === 'paid');
  const pendingPayments = payments.filter((payment) => payment.status === 'pending');
  const overduePayments = payments.filter((payment) => payment.status === 'overdue');
  const collectedAmount = paidPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const outstandingAmount = [...pendingPayments, ...overduePayments].reduce((sum, payment) => sum + payment.amount, 0);
  const pendingAmount = pendingPayments.reduce((sum, payment) => sum + payment.amount, 0);

  const handleFuelFormChange = (event) => {
    const { name, value } = event.target;
    setFuelForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddFuelEntry = (event) => {
    event.preventDefault();
    if (!fuelForm.station || !fuelForm.litres || !fuelForm.amount) return;

    const litres = Number(fuelForm.litres);
    const amount = Number(fuelForm.amount);

    setFuelEntries((prev) => [
      {
        id: `fuel-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        station: fuelForm.station,
        litres,
        amount,
        status: 'submitted',
      },
      ...prev,
    ]);

    setFuelLevel((prev) => Math.min(fuelTracker.tankCapacity, prev + litres));
    setFuelForm({ station: '', litres: '', amount: '' });
  };

  const handlePaymentFormChange = (event) => {
    const { name, value } = event.target;
    setPaymentForm((prev) => ({ ...prev, [name]: name === 'amount' ? value : value }));
  };

  const handleAddPayment = (event) => {
    event.preventDefault();
    if (!paymentForm.parentName || !paymentForm.childName || !paymentForm.dueDate || !paymentForm.amount) return;

    setPayments((prev) => [
      ...prev,
      {
        id: `payment-${Date.now()}`,
        parentName: paymentForm.parentName,
        childName: paymentForm.childName,
        dueDate: paymentForm.dueDate,
        amount: Number(paymentForm.amount),
        status: paymentForm.status,
        method: paymentForm.method || 'Manual entry',
      },
    ]);

    setPaymentForm({
      parentName: '',
      childName: '',
      dueDate: '',
      amount: '',
      method: '',
      status: 'pending',
    });
  };

  const updatePaymentStatus = (paymentId, status) => {
    setPayments((prev) =>
      prev.map((payment) =>
        payment.id === paymentId
          ? {
              ...payment,
              status,
              method: status === 'paid' && payment.method === 'Not received' ? 'Manual confirmation' : payment.method,
            }
          : payment
      )
    );
  };

  return (
    <DashboardLayout
      role="driver"
      title="Driver Dashboard"
      subtitle={`Welcome, ${currentDriver.name}`}
    >
      {/* Online/Offline Toggle */}
      <div className="data-card animate-fade-in" style={{ marginBottom: '1.5rem' }}>
        <div style={{
          padding: '1.25rem 1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: 52, height: 52, borderRadius: 'var(--radius-md)',
              background: isOnline ? 'var(--success-50)' : 'var(--gray-100)',
              color: isOnline ? 'var(--success-600)' : 'var(--gray-400)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 300ms ease',
            }}>
              <Navigation size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--gray-900)' }}>Driver Status</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>
                {isOnline ? 'You are currently online and accepting trips' : 'You are offline — toggle to start accepting trips'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOnline(!isOnline)}
            style={{
              position: 'relative', width: 64, height: 34, borderRadius: 17, border: 'none', cursor: 'pointer',
              background: isOnline ? 'linear-gradient(135deg, #22c55e, #16a34a)' : 'var(--gray-300)',
              transition: 'background 300ms ease', flexShrink: 0,
            }}
          >
            <div style={{
              position: 'absolute', top: 3, left: isOnline ? 33 : 3,
              width: 28, height: 28, borderRadius: '50%', background: '#fff',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              transition: 'left 300ms cubic-bezier(0.23, 1, 0.32, 1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: '0.6rem', fontWeight: 800, color: isOnline ? '#16a34a' : 'var(--gray-400)' }}>
                {isOnline ? 'ON' : 'OFF'}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card animate-fade-in delay-1">
          <div className="stat-card-icon green"><Route /></div>
          <div className="stat-card-info">
            <h3>Assigned Route</h3>
            <div className="value" style={{ fontSize: '1.1rem' }}>
              {currentRoute?.name?.replace('Route A - ', '') || 'None'}
            </div>
            <div className="trend up"><MapPin size={14} /> {currentRoute?.distance} • {currentRoute?.estimatedTime}</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in delay-2">
          <div className="stat-card-icon blue"><Users /></div>
          <div className="stat-card-info">
            <h3>Total Children</h3>
            <div className="value">{assignedStudents.length}</div>
            <div className="trend up"><CheckCircle size={14} /> All accounted for</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in delay-3">
          <div className="stat-card-icon amber"><Ruler /></div>
          <div className="stat-card-info">
            <h3>Distance to Pickup</h3>
            <div className="value">{distToNextPickup.toFixed(1)} km</div>
            <div className="trend up">Next: {nextPickup?.name}</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in delay-4">
          <div className="stat-card-icon purple"><Truck /></div>
          <div className="stat-card-info">
            <h3>My Vehicle</h3>
            <div className="value" style={{ fontSize: '1rem' }}>{currentVehicle?.type}</div>
            <div className="trend up">{currentVehicle?.licensePlate}</div>
          </div>
        </div>
      </div>

      {/* Next Pickup + Route Info */}
      <div className="grid-2">
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Fuel Tracker</h3>
              <p className="subtitle">Vehicle fuel level, range and refuel activity</p>
            </div>
            <div className="tracker-header-actions">
              <button className="btn btn-secondary">
                <Plus size={16} /> Add Fuel Entry
              </button>
              <span className={`status-badge ${fuelPercentage <= 25 ? 'scheduled' : 'active'}`}>
                {fuelPercentage <= 25 ? 'Refuel soon' : 'Sufficient fuel'}
              </span>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            <div className="tracker-panel tracker-panel-fuel">
              <div className="tracker-panel-header">
                <div className="tracker-panel-icon fuel">
                  <Fuel size={22} />
                </div>
                <div>
                  <h4>{fuelLevel}L in tank</h4>
                  <p>{fuelPercentage}% full for {currentVehicle?.type}</p>
                </div>
              </div>
              <div className="tracker-progress">
                <div className="tracker-progress-bar" style={{ width: `${fuelPercentage}%` }} />
              </div>
              <div className="tracker-metrics">
                <div className="tracker-metric">
                  <span className="label">Estimated range</span>
                  <span className="value">{fuelTracker.estimatedRangeKm} km</span>
                </div>
                <div className="tracker-metric">
                  <span className="label">Weekly fuel spend</span>
                  <span className="value">R{fuelTracker.weeklyFuelSpend}</span>
                </div>
                <div className="tracker-metric">
                  <span className="label">Reserve alert</span>
                  <span className="value">{fuelTracker.reserveLitres}L</span>
                </div>
                <div className="tracker-metric">
                  <span className="label">Avg efficiency</span>
                  <span className="value">{fuelTracker.avgConsumptionKmPerLitre} km/L</span>
                </div>
              </div>
            </div>

            <form className="tracker-form" onSubmit={handleAddFuelEntry}>
              <div className="tracker-form-grid">
                <input
                  className="tracker-input"
                  name="station"
                  placeholder="Fuel station"
                  value={fuelForm.station}
                  onChange={handleFuelFormChange}
                />
                <input
                  className="tracker-input"
                  name="litres"
                  type="number"
                  min="1"
                  placeholder="Litres"
                  value={fuelForm.litres}
                  onChange={handleFuelFormChange}
                />
                <input
                  className="tracker-input"
                  name="amount"
                  type="number"
                  min="1"
                  placeholder="Amount (R)"
                  value={fuelForm.amount}
                  onChange={handleFuelFormChange}
                />
              </div>
              <button className="btn btn-primary" type="submit">
                <Save size={16} /> Save Fuel Entry
              </button>
            </form>

            <div className="tracker-list">
              <div className="tracker-list-row tracker-list-header">
                <span>Recent refuels</span>
                <span>Last stop: {fuelTracker.lastRefuel.station}</span>
              </div>
              {fuelEntries.map((entry) => (
                <div className="tracker-list-row" key={entry.id}>
                  <div>
                    <div className="tracker-row-title">{entry.station}</div>
                    <div className="tracker-row-meta">{entry.date} · {entry.litres}L</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="tracker-row-title">R{entry.amount}</div>
                    <span className={`status-badge ${entry.status === 'submitted' ? 'scheduled' : 'active'}`}>
                      {entry.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Parent Payment Tracker</h3>
              <p className="subtitle">Monthly transport fee status for families on your route</p>
            </div>
            <div className="tracker-header-actions">
              <button className="btn btn-secondary">
                <Plus size={16} /> Record Payment
              </button>
              <span className={`status-badge ${overduePayments.length ? 'scheduled' : 'active'}`}>
                {overduePayments.length ? `${overduePayments.length} overdue` : 'On track'}
              </span>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            <div className="tracker-payment-summary">
              <div className="tracker-summary-card paid">
                <div className="tracker-summary-icon">
                  <Wallet size={18} />
                </div>
                <div>
                  <span className="label">Collected</span>
                  <strong>R{collectedAmount}</strong>
                </div>
              </div>
              <div className="tracker-summary-card pending">
                <div className="tracker-summary-icon">
                  <Receipt size={18} />
                </div>
                <div>
                  <span className="label">Pending</span>
                  <strong>R{pendingAmount}</strong>
                </div>
              </div>
              <div className="tracker-summary-card overdue">
                <div className="tracker-summary-icon">
                  <AlertTriangle size={18} />
                </div>
                <div>
                  <span className="label">Outstanding</span>
                  <strong>R{outstandingAmount}</strong>
                </div>
              </div>
            </div>

            <form className="tracker-form" onSubmit={handleAddPayment}>
              <div className="tracker-form-grid tracker-form-grid-payments">
                <input
                  className="tracker-input"
                  name="parentName"
                  placeholder="Parent name"
                  value={paymentForm.parentName}
                  onChange={handlePaymentFormChange}
                />
                <input
                  className="tracker-input"
                  name="childName"
                  placeholder="Child name"
                  value={paymentForm.childName}
                  onChange={handlePaymentFormChange}
                />
                <input
                  className="tracker-input"
                  name="dueDate"
                  type="date"
                  value={paymentForm.dueDate}
                  onChange={handlePaymentFormChange}
                />
                <input
                  className="tracker-input"
                  name="amount"
                  type="number"
                  min="1"
                  placeholder="Amount"
                  value={paymentForm.amount}
                  onChange={handlePaymentFormChange}
                />
                <input
                  className="tracker-input"
                  name="method"
                  placeholder="Method or note"
                  value={paymentForm.method}
                  onChange={handlePaymentFormChange}
                />
                <select
                  className="tracker-input"
                  name="status"
                  value={paymentForm.status}
                  onChange={handlePaymentFormChange}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>
              <button className="btn btn-primary" type="submit">
                <Save size={16} /> Save Payment
              </button>
            </form>

            <div className="tracker-list">
              {payments.map((payment) => (
                <div className="tracker-list-row" key={payment.id}>
                  <div>
                    <div className="tracker-row-title">{payment.parentName}</div>
                    <div className="tracker-row-meta">{payment.childName} · Due {payment.dueDate}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="tracker-row-title">R{payment.amount}</div>
                    <div className="tracker-row-meta">{payment.method}</div>
                  </div>
                  <div className="tracker-payment-actions">
                    <span className={`status-badge ${payment.status === 'paid' ? 'active' : 'scheduled'}`}>
                      {payment.status}
                    </span>
                    <div className="tracker-action-group">
                      <button type="button" className="tracker-action-btn" onClick={() => updatePaymentStatus(payment.id, 'paid')}>
                        Paid
                      </button>
                      <button type="button" className="tracker-action-btn" onClick={() => updatePaymentStatus(payment.id, 'pending')}>
                        Pending
                      </button>
                      <button type="button" className="tracker-action-btn" onClick={() => updatePaymentStatus(payment.id, 'overdue')}>
                        Overdue
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Next Pickup + Route Info */}
      <div className="grid-2">
        {/* Next Pickup Location */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Next Pickup</h3>
              <p className="subtitle">Your upcoming pickup</p>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {nextPickup ? (
              <div style={{
                background: 'linear-gradient(135deg, var(--success-50), #f0fdf4)',
                borderRadius: 'var(--radius-lg)', padding: '1.5rem',
                border: '1px solid var(--success-200)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 'var(--radius-md)',
                    background: 'var(--success-100)', color: 'var(--success-700)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, color: 'var(--gray-900)', fontSize: '1rem' }}>
                      {nextPickup.pickupAddress}
                    </h4>
                    <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>
                      Picking up {nextPickup.name}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--gray-600)', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={14} /> Pickup: {getTodayPickupTime(nextPickup).time}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Navigation size={14} /> {distToNextPickup.toFixed(1)} km away
                  </span>
                  {getTodayPickupTime(nextPickup).source === 'override' && (
                    <span style={{
                      padding: '0.15rem 0.45rem', borderRadius: 'var(--radius-full)',
                      background: '#fef3c7', color: '#92400e', fontSize: '0.7rem', fontWeight: 600,
                    }}>
                      ⚠️ Override: {getTodayPickupTime(nextPickup).reason}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <p style={{ color: 'var(--gray-400)', textAlign: 'center', padding: '2rem 0' }}>No upcoming pickups</p>
            )}
          </div>
        </div>

        {/* Route Overview */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Route Overview</h3>
              <p className="subtitle">{currentRoute?.stops.length || 0} stops on this route</p>
            </div>
            <span className={`status-badge ${currentRoute?.status}`}>
              {currentRoute?.status?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </span>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {currentRoute?.stops.map((stop, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '0.85rem',
                padding: '0.75rem 0',
                borderBottom: i < currentRoute.stops.length - 1 ? '1px solid var(--gray-100)' : 'none',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: i === 0 ? 'var(--success-50)' : i === currentRoute.stops.length - 1 ? 'var(--danger-50)' : 'var(--primary-50)',
                  color: i === 0 ? 'var(--success-600)' : i === currentRoute.stops.length - 1 ? 'var(--danger-600)' : 'var(--primary-600)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.7rem', fontWeight: 700, flexShrink: 0,
                }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-800)' }}>{stop}</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginLeft: '0.5rem' }}>
                    {i === 0 ? 'Start' : i === currentRoute.stops.length - 1 ? 'Final stop' : `Stop ${i}`}
                  </span>
                </div>
                <ChevronRight size={16} style={{ color: 'var(--gray-300)' }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assigned Children with Today's Schedule */}
      <div className="data-card animate-fade-in" style={{ marginTop: '1.5rem' }}>
        <div className="data-card-header">
          <div>
            <h3>Today's Pickup Schedule</h3>
            <p className="subtitle">{assignedStudents.length} children on your route</p>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Child</th>
              <th>Pickup Address</th>
              <th>Today's Time</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {assignedStudents.map((student) => {
              const tp = getTodayPickupTime(student);
              return (
                <tr key={student.id}>
                  <td>
                    <div className="name-cell">
                      <div className="avatar">{student.avatar}</div>
                      <div className="name-text">
                        <div className="primary">{student.name}</div>
                        <div className="secondary">{student.school} • {student.grade}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gray-600)' }}>
                      <MapPin size={14} style={{ color: 'var(--primary-400)', flexShrink: 0 }} />
                      {student.pickupAddress}
                    </div>
                  </td>
                  <td>
                    <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-900)' }}>
                      {tp.time}
                    </span>
                  </td>
                  <td>
                    {tp.source === 'override' ? (
                      <span className="status-badge scheduled" style={{ fontSize: '0.72rem' }}>
                        ⚠️ {tp.reason}
                      </span>
                    ) : tp.source === 'weekly' ? (
                      <span className="status-badge active" style={{ fontSize: '0.72rem' }}>📅 Weekly</span>
                    ) : (
                      <span className="status-badge active" style={{ fontSize: '0.72rem' }}>🕐 Daily</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
