import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { schools } from "../../data/mockData";
import { MapPin, Send } from "lucide-react";

export default function ParentTransportRequest() {

  const [childName, setChildName] = useState("");
  const [pickupArea, setPickupArea] = useState("");
  const [returnTrip, setReturnTrip] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <DashboardLayout
      role="parent"
      title="Transport Request"
      subtitle="Request transport for your child"
    >

      <div className="data-card">

        <div className="data-card-header">
          <h3>Request School Transport</h3>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}
        >

          <input
            type="text"
            placeholder="Child name"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            style={{ padding: "0.6rem", borderRadius: "6px" }}
          />

          <input
            type="text"
            placeholder="Pickup Area"
            value={pickupArea}
            onChange={(e) => setPickupArea(e.target.value)}
            style={{ padding: "0.6rem", borderRadius: "6px" }}
          />

          <label style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={returnTrip}
              onChange={(e) => setReturnTrip(e.target.checked)}
            />
            Return trip needed
          </label>

          <button className="btn btn-primary" type="submit">
            <Send size={16}/> Submit Request
          </button>

          {submitted && (
            <div style={{ color: "green", fontSize: "0.9rem" }}>
              Request submitted successfully
            </div>
          )}

        </form>

      </div>

    </DashboardLayout>
  );
}