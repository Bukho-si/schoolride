import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Bus, Route as RouteIcon, Bell, ChevronLeft,
  GraduationCap, MapPin, Search, Settings, Truck, Navigation, Baby,
  Clock, Edit3, School, Megaphone, FileText, Shield
} from 'lucide-react';

const navConfigs = {
  admin: {
    role: 'Admin Panel',
    roleClass: 'admin',
    activeClass: 'admin-active',
    sections: [
      {
        title: 'Overview',
        links: [
          { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
          { to: '/admin/tracking', icon: Navigation, label: 'Live Tracking' },
          { to: '/admin/notifications', icon: Bell, label: 'Notifications', badge: 3 },
        ],
      },
      {
        title: 'Management',
        links: [
          { to: '/admin/drivers', icon: Bus, label: 'Drivers' },
          { to: '/admin/vehicles', icon: Truck, label: 'Vehicles' },
          { to: '/admin/kids', icon: Baby, label: 'Kids' },
          { to: '/admin/parents', icon: Users, label: 'Parents' },
          { to: '/admin/routes', icon: RouteIcon, label: 'Routes' },
        ],
      },
    ],
  },
  school: {
    role: 'School Panel',
    roleClass: 'school',
    activeClass: 'school-active',
    sections: [
      {
        title: 'Overview',
        links: [
          { to: '/school', icon: LayoutDashboard, label: 'Dashboard' },
        ],
      },
      {
        title: 'Management',
        links: [
          { to: '/school/bell-times', icon: Clock, label: 'Grade Bell Times' },
          { to: '/school/announcements', icon: Megaphone, label: 'Announcements' },
          { to: '/school/parents', icon: Users, label: 'Registered Parents' },
          { to: '/school/transport-requests', icon: FileText, label: 'Transport Requests' },
          { to: '/school/drivers', icon: Bus, label: 'Drivers' },
        ],
      },
    ],
  },
  driver: {
    role: 'Driver App',
    roleClass: 'driver',
    activeClass: 'driver-active',
    sections: [
      {
        title: 'Overview',
        links: [
          { to: '/driver', icon: LayoutDashboard, label: 'Dashboard' },
          { to: '/driver/route-map', icon: Navigation, label: 'Route Map' },
          { to: '/driver/notifications', icon: Bell, label: 'Notifications', badge: 1 },
        ],
      },
      {
        title: 'Operations',
        links: [
          { to: '/driver/pickup-list', icon: Baby, label: 'Kids Pickup' },
          { to: '/driver/pickup-confirm', icon: GraduationCap, label: 'Pickup Confirmation' },
          { to: '/driver/dropoff-confirm', icon: MapPin, label: 'Dropoff Confirmation' },
          { to: '/driver/update-pickup', icon: Clock, label: 'Update Pickup Time' },
          { to: '/driver/transport-requests', icon: FileText, label: 'Transport Requests' },
        ],
      },
    ],
  },
  parent: {
    role: 'Parent App',
    roleClass: 'parent',
    activeClass: 'parent-active',
    sections: [
      {
        title: 'Overview',
        links: [
          { to: '/parent', icon: LayoutDashboard, label: 'Dashboard' },
          { to: '/parent/notifications', icon: Bell, label: 'Notifications', badge: 2 },
        ],
      },
      {
        title: 'My Family',
        links: [
          { to: '/parent/kids', icon: Baby, label: 'Kids List' },
          { to: '/parent/add-child', icon: GraduationCap, label: 'Add Child' },
          { to: '/parent/add-school', icon: MapPin, label: 'Add School' },
          { to: '/parent/contact', icon: Users, label: 'Contact Details' },
          { to: '/parent/update-pickup', icon: Edit3, label: 'Update Pickup' },
        ],
      },
      {
        title: 'Transport',
        links: [
          { to: '/parent/track', icon: Navigation, label: 'Track Vehicle' },
          { to: '/parent/find-driver', icon: Search, label: 'Find Driver' },
          { to: '/parent/transport-request', icon: FileText, label: 'Transport Request' },
        ],
      },
    ],
  },
};

export default function DashboardLayout({ role, title, subtitle, children }) {
  const navigate = useNavigate();
  const config = navConfigs[role];

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">🚌</div>
            <span>School<em>Ride</em></span>
          </div>
          <div className={`sidebar-role ${config.roleClass}`}>{config.role}</div>
        </div>

        <nav className="sidebar-nav">
          {config.sections.map((section) => (
            <div key={section.title}>
              <div className="sidebar-section-title">{section.title}</div>
              {section.links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? `active ${config.activeClass}` : ''}`
                  }
                >
                  <link.icon />
                  {link.label}
                  {link.badge && <span className="badge">{link.badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-back" onClick={() => navigate('/')}>
            <ChevronLeft />
            Back to Home
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="top-bar">
          <div className="top-bar-left">
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <div className="top-bar-right">
            <div className="top-bar-search">
              <Search />
              <input type="text" placeholder="Search..." />
            </div>
            <button className="top-bar-icon-btn">
              <Bell />
              <span className="notification-dot"></span>
            </button>
            <button className="top-bar-icon-btn">
              <Settings />
            </button>
            <div className="top-bar-avatar">
              {role === 'admin' ? '👤' : role === 'school' ? '🏫' : role === 'driver' ? '👨🏾‍✈️' : '👩🏾'}
            </div>
          </div>
        </div>

        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}
