import DashboardLayout from "../../components/DashboardLayout";
import { schools, transportRequests, parents, drivers } from "../../data/mockData";
import { FileText, MapPin, ArrowRight, Bus, CheckCircle, Clock, AlertTriangle } from "lucide-react";

export default function SchoolTransportRequests() {

  const currentSchool = schools?.[0];

  if (!currentSchool) {
    return (
      <DashboardLayout role="school" title="Transport Requests">
        <p style={{ padding: "2rem" }}>No school data available.</p>
      </DashboardLayout>
    );
  }

  const schoolRequests = transportRequests.filter(
    (r) => r.schoolId === currentSchool.id
  );

  const statusConfig = {
    pending: { label: "Pending", color: "#f59e0b", bg: "#fef3c7" },
    active: { label: "Active", color: "var(--primary-500)", bg: "var(--primary-50)" },
    matched: { label: "Matched", color: "var(--success-600)", bg: "var(--success-50)" }
  };

  const pendingCount = schoolRequests.filter((r) => r.status === "pending").length;
  const activeCount = schoolRequests.filter((r) => r.status === "active").length;
  const matchedCount = schoolRequests.filter((r) => r.status === "matched").length;

  return (
    <DashboardLayout
      role="school"
      title="Transport Requests"
      subtitle={`${schoolRequests.length} requests for ${currentSchool.name}`}
    >

      {/* Summary */}
      <div
        className="stats-grid"
        style={{
          marginBottom: "1.25rem",
          gridTemplateColumns: "repeat(3, 1fr)"
        }}
      >

        <div className="stat-card">
          <div className="stat-card-icon amber">
            <AlertTriangle size={18} />
          </div>

          <div className="stat-card-info">
            <h3>Pending</h3>
            <div className="value">{pendingCount}</div>
          </div>
        </div>


        <div className="stat-card">
          <div className="stat-card-icon blue">
            <FileText size={18} />
          </div>

          <div className="stat-card-info">
            <h3>Active</h3>
            <div className="value">{activeCount}</div>
          </div>
        </div>


        <div className="stat-card">
          <div className="stat-card-icon green">
            <CheckCircle size={18} />
          </div>

          <div className="stat-card-info">
            <h3>Matched</h3>
            <div className="value">{matchedCount}</div>
          </div>
        </div>

      </div>


      {/* Requests List */}
      <div className="data-card">

        <div className="data-card-header">
          <div>
            <h3>All Transport Requests</h3>
            <p className="subtitle">
              From parents at {currentSchool.name}
            </p>
          </div>
        </div>

        <div style={{ padding: "0 1.5rem 1.5rem" }}>

          {schoolRequests.length === 0 ? (
            <p
              style={{
                color: "var(--gray-400)",
                textAlign: "center",
                padding: "2rem"
              }}
            >
              No transport requests yet
            </p>
          ) : (

            schoolRequests.map((req) => {

              const parent = parents.find((p) => p.id === req.parentId);
              const driver = req.driverId
                ? drivers.find((d) => d.id === req.driverId)
                : null;

              const sc = statusConfig[req.status] || statusConfig.pending;

              return (
                <div
                  key={req.id}
                  style={{
                    padding: "1.25rem",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--gray-50)",
                    border: "1px solid var(--gray-100)",
                    marginBottom: "0.75rem"
                  }}
                >

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "0.75rem"
                    }}
                  >

                    <div style={{ display: "flex", gap: "0.65rem" }}>

                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: "var(--radius-md)",
                          background: "var(--primary-50)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "1.2rem"
                        }}
                      >
                        🎒
                      </div>

                      <div>
                        <h4 style={{ fontWeight: 700 }}>
                          {req.childName}
                        </h4>

                        <span style={{ fontSize: "0.78rem" }}>
                          {req.school}
                        </span>
                      </div>

                    </div>


                    <span
                      style={{
                        padding: "0.2rem 0.6rem",
                        borderRadius: "var(--radius-full)",
                        background: sc.bg,
                        color: sc.color,
                        fontSize: "0.72rem",
                        fontWeight: 700
                      }}
                    >
                      {sc.label}
                    </span>

                  </div>


                  <div
                    style={{
                      display: "flex",
                      gap: "1.5rem",
                      fontSize: "0.82rem",
                      flexWrap: "wrap"
                    }}
                  >

                    <span style={{ display: "flex", gap: "0.3rem" }}>
                      <MapPin size={14} />
                      Pickup: {req.pickupArea}
                    </span>

                    <span style={{ display: "flex", gap: "0.3rem" }}>
                      <ArrowRight size={14} />
                      Return: {req.returnTrip ? "Yes" : "No"}
                    </span>

                    <span>
                      👤 Parent: {parent?.name || "Unknown"}
                    </span>

                  </div>


                  {req.notes && (
                    <p
                      style={{
                        fontSize: "0.78rem",
                        fontStyle: "italic",
                        marginTop: "0.4rem"
                      }}
                    >
                      "{req.notes}"
                    </p>
                  )}


                  {driver && (
                    <div
                      style={{
                        marginTop: "0.65rem",
                        padding: "0.6rem 0.85rem",
                        borderRadius: "var(--radius-md)",
                        background: "var(--success-50)",
                        border: "1px solid var(--success-100)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem"
                      }}
                    >
                      <Bus size={14} />
                      <span style={{ fontWeight: 600 }}>
                        Matched with: {driver.name} ({driver.vehicle})
                      </span>
                    </div>
                  )}


                  <div
                    style={{
                      marginTop: "0.5rem",
                      fontSize: "0.72rem",
                      color: "var(--gray-400)",
                      display: "flex",
                      gap: "0.3rem"
                    }}
                  >
                    <Clock size={11} />
                    Submitted{" "}
                    {new Date(req.createdAt).toLocaleDateString("en-ZA", {
                      day: "numeric",
                      month: "short"
                    })}
                  </div>

                </div>
              );
            })

          )}

        </div>

      </div>

    </DashboardLayout>
  );
}