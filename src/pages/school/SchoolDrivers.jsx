import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { schools, drivers, vehicles } from "../../data/mockData";
import { Bus, Star, Shield, MapPin, CheckCircle, UserPlus, Search } from "lucide-react";

export default function SchoolDrivers() {

  const currentSchool = schools?.[0];

  if (!currentSchool) {
    return (
      <DashboardLayout role="school" title="Drivers">
        <p style={{ padding: "2rem" }}>No school data available.</p>
      </DashboardLayout>
    );
  }

  const [searchQuery, setSearchQuery] = useState("");

  const associatedDrivers = drivers.filter(
    (d) => currentSchool.associatedDrivers?.includes(d.id)
  );

  const independentDrivers = drivers.filter(
    (d) => d.verificationStatus === "independent" && d.status !== "inactive"
  );

  const otherSchoolDrivers = drivers.filter(
    (d) =>
      d.verificationStatus === "school-associated" &&
      !currentSchool.associatedDrivers?.includes(d.id) &&
      d.status !== "inactive"
  );

  const allDrivers = [
    ...associatedDrivers,
    ...independentDrivers,
    ...otherSchoolDrivers
  ];

  const filteredDrivers = allDrivers.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.operatingArea.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.vehicle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [recommendedIds, setRecommendedIds] = useState(
    new Set(currentSchool.associatedDrivers || [])
  );

  const toggleRecommend = (driverId) => {
    setRecommendedIds((prev) => {
      const next = new Set(prev);

      if (next.has(driverId)) {
        next.delete(driverId);
      } else {
        next.add(driverId);
      }

      return next;
    });
  };

  const avgRating =
    allDrivers.length > 0
      ? (allDrivers.reduce((a, d) => a + d.rating, 0) / allDrivers.length).toFixed(1)
      : "0.0";

  return (
    <DashboardLayout
      role="school"
      title="Drivers"
      subtitle="Associated and available drivers"
    >

      {/* Summary Cards */}
      <div
        className="stats-grid"
        style={{
          marginBottom: "1.25rem",
          gridTemplateColumns: "repeat(3, 1fr)"
        }}
      >

        <div className="stat-card">
          <div className="stat-card-icon green">
            <Shield size={18} />
          </div>

          <div className="stat-card-info">
            <h3>School Verified</h3>
            <div className="value">{recommendedIds.size}</div>
          </div>
        </div>


        <div className="stat-card">
          <div className="stat-card-icon blue">
            <Bus size={18} />
          </div>

          <div className="stat-card-info">
            <h3>Independent</h3>
            <div className="value">{independentDrivers.length}</div>
          </div>
        </div>


        <div className="stat-card">
          <div className="stat-card-icon amber">
            <Star size={18} />
          </div>

          <div className="stat-card-info">
            <h3>Avg Rating</h3>
            <div className="value">{avgRating}</div>
          </div>
        </div>

      </div>


      {/* Search */}
      <div className="data-card" style={{ marginBottom: "1.25rem" }}>

        <div
          style={{
            padding: "0.85rem 1.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem"
          }}
        >

          <Search size={18} style={{ color: "var(--gray-400)" }} />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search drivers by name, area, or vehicle..."
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: "0.88rem",
              background: "transparent"
            }}
          />

        </div>

      </div>


      {/* Drivers List */}
      <div className="data-card">

        <div className="data-card-header">
          <div>
            <h3>All Available Drivers</h3>
            <p className="subtitle">
              {filteredDrivers.length} drivers • School verified appear first
            </p>
          </div>
        </div>

        <div style={{ padding: "0 1.5rem 1.5rem" }}>

          {filteredDrivers.map((d) => {

            const isRecommended = recommendedIds.has(d.id);

            const veh = vehicles.find((v) => v.id === d.vehicleId);

            return (
              <div
                key={d.id}
                style={{
                  padding: "1rem",
                  borderRadius: "var(--radius-lg)",
                  background: isRecommended ? "var(--success-50)" : "var(--gray-50)",
                  border: `1px solid ${
                    isRecommended ? "var(--success-200)" : "var(--gray-100)"
                  }`,
                  marginBottom: "0.65rem",
                  display: "flex",
                  justifyContent: "space-between"
                }}
              >

                <div style={{ display: "flex", gap: "0.85rem", flex: 1 }}>

                  <span style={{ fontSize: "1.6rem" }}>{d.avatar}</span>

                  <div>

                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>

                      <span style={{ fontWeight: 700 }}>
                        {isRecommended ? "⭐" : "🚐"} {d.name}
                      </span>

                      {isRecommended && (
                        <span
                          style={{
                            fontSize: "0.62rem",
                            padding: "0.12rem 0.45rem",
                            borderRadius: "var(--radius-full)",
                            background: "var(--success-100)",
                            color: "var(--success-700)",
                            fontWeight: 700
                          }}
                        >
                          School Verified
                        </span>
                      )}

                    </div>

                    <div style={{ fontSize: "0.78rem", color: "var(--gray-500)" }}>
                      {d.vehicle} • {veh?.capacity || "?"} seats
                    </div>

                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--gray-400)",
                        display: "flex",
                        gap: "0.3rem"
                      }}
                    >
                      <MapPin size={11} />
                      {d.operatingArea}
                    </div>

                  </div>

                </div>


                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>

                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontWeight: 700 }}>
                      ⭐ {d.rating}
                    </div>
                    <div style={{ fontSize: "0.68rem", color: "var(--gray-400)" }}>
                      {d.totalTrips} trips
                    </div>
                  </div>


                  <button
                    onClick={() => toggleRecommend(d.id)}
                    style={{
                      padding: "0.45rem 0.85rem",
                      borderRadius: "var(--radius-md)",
                      border: `1px solid ${
                        isRecommended ? "var(--success-300)" : "var(--primary-300)"
                      }`,
                      background: isRecommended ? "var(--success-100)" : "var(--primary-50)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.3rem"
                    }}
                  >

                    {isRecommended ? (
                      <>
                        <CheckCircle size={13} /> Verified
                      </>
                    ) : (
                      <>
                        <UserPlus size={13} /> Recommend
                      </>
                    )}

                  </button>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </DashboardLayout>
  );
}