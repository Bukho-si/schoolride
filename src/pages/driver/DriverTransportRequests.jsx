import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { transportRequests, drivers, parents } from "../../data/mockData";
import { FileText, MapPin, CheckCircle, Clock } from "lucide-react";

const currentDriver = drivers[0];

export default function DriverTransportRequests() {

  const [requests, setRequests] = useState(
    transportRequests.filter(r => r.status === "pending")
  );

  const acceptRequest = (id) => {
    setRequests(prev =>
      prev.map(req =>
        req.id === id ? { ...req, status: "matched", driverId: currentDriver.id } : req
      )
    );
  };

  return (
    <DashboardLayout
      role="driver"
      title="Transport Requests"
      subtitle="Parents requesting school transport"
    >

      <div className="data-card">

        <div className="data-card-header">
          <div>
            <h3>Available Requests</h3>
            <p className="subtitle">{requests.length} requests</p>
          </div>
        </div>

        <div style={{ padding: "0 1.5rem 1.5rem" }}>

          {requests.map(req => {

            const parent = parents.find(p => p.id === req.parentId);

            return (
              <div
                key={req.id}
                style={{
                  padding: "1rem",
                  borderRadius: "var(--radius-md)",
                  background: "var(--gray-50)",
                  border: "1px solid var(--gray-100)",
                  marginBottom: "0.6rem"
                }}
              >

                <h4 style={{ fontWeight: 700 }}>
                  🎒 {req.childName}
                </h4>

                <div style={{ fontSize: "0.85rem", marginTop: "4px" }}>
                  Parent: {parent?.name}
                </div>

                <div style={{
                  display: "flex",
                  gap: "1rem",
                  marginTop: "6px",
                  fontSize: "0.8rem"
                }}>

                  <span>
                    <MapPin size={14}/> {req.pickupArea}
                  </span>

                  <span>
                    Return: {req.returnTrip ? "Yes" : "No"}
                  </span>

                </div>

                {req.status === "pending" && (

                  <button
                    className="btn btn-primary"
                    style={{ marginTop: "10px" }}
                    onClick={() => acceptRequest(req.id)}
                  >
                    <CheckCircle size={16}/> Accept Request
                  </button>

                )}

                {req.status === "matched" && (
                  <div style={{
                    marginTop: "8px",
                    fontSize: "0.8rem",
                    color: "green",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}>
                    <Clock size={14}/> Accepted
                  </div>
                )}

              </div>
            );

          })}

        </div>

      </div>

    </DashboardLayout>
  );
}