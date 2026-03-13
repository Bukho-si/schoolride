import DashboardLayout from "../../components/DashboardLayout";
import { drivers } from "../../data/mockData";
import { Star, MapPin, Bus } from "lucide-react";

export default function ParentFindDriver() {
  return (
    <DashboardLayout role="parent" title="Find Driver" subtitle="Browse available transport drivers">

      <div className="data-card">
        <div className="data-card-header">
          <div>
            <h3>Available Drivers</h3>
            <p className="subtitle">{drivers.length} drivers nearby</p>
          </div>
        </div>

        <div style={{ padding: "0 1.5rem 1.5rem" }}>
          {drivers.map(driver => (
            <div
              key={driver.id}
              style={{
                padding: "1rem",
                borderRadius: "var(--radius-md)",
                background: "var(--gray-50)",
                border: "1px solid var(--gray-100)",
                marginBottom: "0.7rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >

              <div style={{ display: "flex", gap: "0.7rem", alignItems: "center" }}>
                <span style={{ fontSize: "1.7rem" }}>{driver.avatar}</span>

                <div>
                  <h4 style={{ fontWeight: 700 }}>{driver.name}</h4>

                  <div style={{ fontSize: "0.8rem", color: "var(--gray-500)" }}>
                    <MapPin size={14}/> {driver.operatingArea}
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700 }}>
                  ⭐ {driver.rating}
                </div>

                <div style={{ fontSize: "0.75rem", color: "var(--gray-400)" }}>
                  <Bus size={14}/> {driver.vehicle}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

    </DashboardLayout>
  );
}