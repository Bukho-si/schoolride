import { useNavigate } from "react-router-dom";
import { Shield, Bus, Users, ArrowRight, School } from "lucide-react";

const roles = [
  {
    id: "admin-card",
    path: "/admin",
    icon: Shield,
    title: "Admin Panel",
    description: "Manage drivers, routes and students.",
    theme: "admin"
  },
  {
    id: "school-card",
    path: "/school",
    icon: School,
    title: "School Panel",
    description: "Manage bell times, announcements and drivers.",
    theme: "school"
  },
  {
    id: "driver-card",
    path: "/driver",
    icon: Bus,
    title: "Driver App",
    description: "Manage pickup and drop-off.",
    theme: "driver"
  },
  {
    id: "parent-card",
    path: "/parent",
    icon: Users,
    title: "Parent App",
    description: "Track your child's ride.",
    theme: "parent"
  }
];

export default function LandingPage() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    if (!path) return;
    navigate(path);
  };

  return (
    <div className="landing-page">

      {/* Background decorative elements */}
      <div className="landing-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Header */}
      <header className="landing-header">
        <div className="landing-logo">
          <div className="landing-logo-icon">🚌</div>
          <h1>
            School<span>Ride</span>
          </h1>
        </div>

        <div className="landing-badge">
          School Transport Management Platform
        </div>
      </header>

      {/* Hero Section */}
      <div className="landing-content">

        <div className="landing-hero animate-fade-in">
          <h2>
            Choose Your <span className="highlight">Dashboard</span>
          </h2>
          <p>
            Select your role to access the SchoolRide system.
          </p>
        </div>

        {/* Role Cards */}
        <div className="landing-cards">

          {roles.map((role, index) => {

            const Icon = role.icon;

            return (
              <div
                key={role.id}
                id={role.id}
                className={`role-card animate-slide-up delay-${index + 1}`}
                role="button"
                tabIndex={0}
                onClick={() => handleNavigate(role.path)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleNavigate(role.path);
                  }
                }}
              >

                {/* Glow */}
                <div className={`role-card-glow ${role.theme}`}></div>

                {/* Icon */}
                <div className={`role-card-icon ${role.theme}`}>
                  <Icon size={40} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3>{role.title}</h3>

                {/* Description */}
                <p>{role.description}</p>

                {/* Button */}
                <button
                  className={`role-card-btn ${role.theme}`}
                  onClick={() => handleNavigate(role.path)}
                >
                  Open Dashboard <ArrowRight size={16} />
                </button>

              </div>
            );
          })}

        </div>
      </div>

      {/* Footer */}
      <footer className="landing-footer">
        <p>
          © 2026 SchoolRide — Smart School Transport Platform
        </p>
      </footer>

    </div>
  );
}