import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { schoolAnnouncements, schools } from "../../data/mockData";
import { Send, CheckCircle, Clock } from "lucide-react";

export default function SchoolAnnouncements() {

  const currentSchool = schools?.[0];

  if (!currentSchool) {
    return (
      <DashboardLayout role="school" title="Announcements">
        <p style={{ padding: "2rem" }}>No school data available.</p>
      </DashboardLayout>
    );
  }

  const myAnnouncements = schoolAnnouncements.filter(
    (a) => a.schoolId === currentSchool.id
  );

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("medium");
  const [submitted, setSubmitted] = useState(false);
  const [announcements, setAnnouncements] = useState(myAnnouncements);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !message) return;

    const newAnnouncement = {
      id: `ann-${Date.now()}`,
      schoolId: currentSchool.id,
      title,
      message,
      timestamp: new Date().toISOString(),
      priority
    };

    setAnnouncements((prev) => [newAnnouncement, ...prev]);

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setTitle("");
      setMessage("");
      setPriority("medium");
    }, 2500);
  };

  const inputStyle = {
    width: "100%",
    padding: "0.75rem 1rem",
    borderRadius: "var(--radius-md)",
    border: "1px solid var(--gray-200)",
    fontSize: "0.88rem",
    background: "var(--bg-card)",
    color: "var(--gray-800)",
    outline: "none",
    boxSizing: "border-box"
  };

  const priorityConfig = {
    high: { icon: "⚠️", label: "Urgent", color: "#ef4444", bg: "#fef2f2" },
    medium: { icon: "📢", label: "Important", color: "#f59e0b", bg: "#fef3c7" },
    low: { icon: "ℹ️", label: "Info", color: "var(--primary-500)", bg: "var(--primary-50)" }
  };

  return (
    <DashboardLayout
      role="school"
      title="Announcements"
      subtitle="Send announcements to parents"
    >

      <div className="grid-2">

        {/* New Announcement */}
        <div className="data-card">

          <div className="data-card-header">
            <div>
              <h3>New Announcement</h3>
              <p className="subtitle">Broadcast to all parents</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ padding: "0 1.5rem 1.5rem" }}>

            <div style={{ marginBottom: "1rem" }}>
              <label style={{ fontWeight: 600 }}>Title *</label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Example: Early closing today"
                style={inputStyle}
                required
              />
            </div>


            <div style={{ marginBottom: "1rem" }}>
              <label style={{ fontWeight: 600 }}>Message *</label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe the announcement..."
                style={{ ...inputStyle, minHeight: 100 }}
                required
              />
            </div>


            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ fontWeight: 600 }}>Priority</label>

              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                {Object.entries(priorityConfig).map(([key, cfg]) => (

                  <button
                    key={key}
                    type="button"
                    onClick={() => setPriority(key)}
                    style={{
                      flex: 1,
                      padding: "0.6rem",
                      borderRadius: "var(--radius-md)",
                      border: `2px solid ${
                        priority === key ? cfg.color : "var(--gray-200)"
                      }`,
                      background: priority === key ? cfg.bg : "var(--bg-card)",
                      color: priority === key ? cfg.color : "var(--gray-600)",
                      fontWeight: 600,
                      fontSize: "0.78rem",
                      cursor: "pointer"
                    }}
                  >
                    {cfg.icon} {cfg.label}
                  </button>

                ))}
              </div>
            </div>


            {submitted ? (
              <div
                style={{
                  padding: "0.85rem",
                  borderRadius: "var(--radius-md)",
                  background: "var(--success-50)",
                  color: "var(--success-700)",
                  fontWeight: 600,
                  display: "flex",
                  justifyContent: "center",
                  gap: "0.4rem"
                }}
              >
                <CheckCircle size={18} />
                Announcement sent to all parents!
              </div>
            ) : (
              <button
                className="btn btn-primary"
                type="submit"
                style={{ width: "100%" }}
              >
                <Send size={16} />
                Send Announcement
              </button>
            )}

          </form>

        </div>


        {/* Announcement History */}
        <div className="data-card">

          <div className="data-card-header">
            <div>
              <h3>Announcement History</h3>
              <p className="subtitle">
                {announcements.length} announcements
              </p>
            </div>
          </div>

          <div className="activity-feed" style={{ padding: "0 1.5rem 1rem" }}>

            {announcements.map((ann) => {

              const cfg = priorityConfig[ann.priority] || priorityConfig.low;

              return (
                <div
                  key={ann.id}
                  style={{
                    padding: "1rem",
                    borderRadius: "var(--radius-md)",
                    background: cfg.bg,
                    border: `1px solid ${cfg.color}20`,
                    marginBottom: "0.75rem"
                  }}
                >

                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <h4 style={{ fontWeight: 700 }}>
                      {cfg.icon} {ann.title}
                    </h4>

                    <span
                      style={{
                        fontSize: "0.65rem",
                        padding: "0.1rem 0.4rem",
                        borderRadius: "var(--radius-full)",
                        background: `${cfg.color}20`,
                        color: cfg.color,
                        fontWeight: 700
                      }}
                    >
                      {cfg.label.toUpperCase()}
                    </span>
                  </div>

                  <p style={{ marginTop: "0.3rem" }}>
                    {ann.message}
                  </p>

                  <div
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--gray-400)",
                      marginTop: "0.3rem",
                      display: "flex",
                      gap: "0.3rem"
                    }}
                  >
                    <Clock size={11} />
                    {new Date(ann.timestamp).toLocaleDateString("en-ZA", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}
