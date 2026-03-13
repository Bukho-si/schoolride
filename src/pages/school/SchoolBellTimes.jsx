import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { schools } from "../../data/mockData";
import { Clock, Save, CheckCircle, Edit3, RotateCcw } from "lucide-react";

export default function SchoolBellTimes() {

  const currentSchool = schools?.[0];

  if (!currentSchool) {
    return (
      <DashboardLayout role="school" title="Grade Bell Times">
        <p style={{ padding: "2rem" }}>No school data available.</p>
      </DashboardLayout>
    );
  }

  const [bellTimes, setBellTimes] = useState({ ...currentSchool.bellTimes });
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (grade, value) => {
    setBellTimes((prev) => ({
      ...prev,
      [grade]: value
    }));
  };

  const handleSave = () => {
    setSaved(true);
    setEditing(false);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  const handleReset = () => {
    setBellTimes({ ...currentSchool.bellTimes });
    setEditing(false);
  };

  const gradeGroups = [
    {
      label: "Foundation Phase",
      grades: ["Grade R", "Grade 1", "Grade 2", "Grade 3"],
      color: "var(--success-500)",
      bg: "var(--success-50)"
    },
    {
      label: "Intermediate Phase",
      grades: ["Grade 4", "Grade 5", "Grade 6"],
      color: "var(--primary-500)",
      bg: "var(--primary-50)"
    },
    {
      label: "Senior Phase",
      grades: ["Grade 7"],
      color: "var(--accent-500)",
      bg: "var(--accent-50)"
    }
  ];

  const inputStyle = {
    padding: "0.5rem 0.75rem",
    borderRadius: "var(--radius-md)",
    border: "1px solid var(--gray-200)",
    fontSize: "0.95rem",
    fontFamily: "monospace",
    fontWeight: 700,
    width: 100,
    textAlign: "center",
    background: "var(--bg-card)",
    color: "var(--gray-900)",
    outline: "none"
  };

  return (
    <DashboardLayout
      role="school"
      title="Grade Bell Times"
      subtitle="Manage dismissal times per grade"
    >

      <div style={{ maxWidth: 700, margin: "0 auto" }}>

        {/* School Info */}
        <div className="data-card" style={{ marginBottom: "1.25rem" }}>
          <div
            style={{
              padding: "1rem 1.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >

            <div>
              <h3 style={{ fontWeight: 700 }}>
                {currentSchool.name}
              </h3>

              <p style={{ fontSize: "0.82rem", color: "var(--gray-500)" }}>
                {Object.keys(currentSchool.bellTimes).length} grades • {currentSchool.address}
              </p>
            </div>

            <div style={{ display: "flex", gap: "0.5rem" }}>

              {!editing ? (
                <button
                  className="btn btn-primary"
                  onClick={() => setEditing(true)}
                >
                  <Edit3 size={15} /> Edit Times
                </button>
              ) : (
                <>
                  <button
                    className="btn btn-primary"
                    onClick={handleSave}
                  >
                    <Save size={15} /> Save
                  </button>

                  <button
                    className="btn btn-secondary"
                    onClick={handleReset}
                  >
                    <RotateCcw size={15} /> Cancel
                  </button>
                </>
              )}

            </div>

          </div>
        </div>


        {saved && (
          <div
            style={{
              padding: "0.85rem",
              borderRadius: "var(--radius-md)",
              background: "var(--success-50)",
              color: "var(--success-700)",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
              marginBottom: "1.25rem"
            }}
          >
            <CheckCircle size={18} />
            Bell times updated successfully!
          </div>
        )}


        {/* Bell Times */}
        {gradeGroups.map((group) => {

          const availableGrades = group.grades.filter(
            (g) => currentSchool.bellTimes[g]
          );

          if (availableGrades.length === 0) return null;

          return (
            <div
              key={group.label}
              className="data-card"
              style={{ marginBottom: "1rem" }}
            >

              <div className="data-card-header">
                <div>
                  <h3 style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: group.color
                      }}
                    />
                    {group.label}
                  </h3>

                  <p className="subtitle">
                    {availableGrades.length} grades
                  </p>
                </div>
              </div>


              <div style={{ padding: "0 1.5rem 1.5rem" }}>

                {availableGrades.map((grade) => (

                  <div
                    key={grade}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "0.85rem",
                      borderRadius: "var(--radius-md)",
                      background: group.bg,
                      border: `1px solid ${group.color}20`,
                      marginBottom: "0.5rem"
                    }}
                  >

                    <div style={{ display: "flex", gap: "0.65rem", alignItems: "center" }}>
                      <Clock size={18} style={{ color: group.color }} />
                      <span style={{ fontWeight: 600 }}>{grade}</span>
                    </div>

                    {editing ? (
                      <input
                        type="time"
                        value={bellTimes[grade] || ""}
                        onChange={(e) =>
                          handleChange(grade, e.target.value)
                        }
                        style={inputStyle}
                      />
                    ) : (
                      <span
                        style={{
                          fontFamily: "monospace",
                          fontWeight: 800,
                          fontSize: "1.2rem"
                        }}
                      >
                        {bellTimes[grade]}
                      </span>
                    )}

                  </div>

                ))}

              </div>

            </div>
          );
        })}

      </div>

    </DashboardLayout>
  );
}
