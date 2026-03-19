import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import {
  schools,
  students,
  parents,
  drivers,
  transportRequests,
  schoolAnnouncements
} from "../../data/mockData";
import {
  Users,
  GraduationCap,
  Bus,
  FileText,
  Clock,
  Megaphone,
  Settings,
  Plus,
  Save,
  Edit3,
  UserSquare2
} from "lucide-react";

export default function SchoolDashboard() {
  const currentSchool = schools?.[0];
  const defaultBellTimes = {
    ...(currentSchool?.bellTimes || {}),
    "Grade 8": currentSchool?.bellTimes?.["Grade 8"] || "14:30",
    "Grade 9": currentSchool?.bellTimes?.["Grade 9"] || "14:30",
    "Grade 10": currentSchool?.bellTimes?.["Grade 10"] || "15:00",
    "Grade 11": currentSchool?.bellTimes?.["Grade 11"] || "15:00",
    "Grade 12": currentSchool?.bellTimes?.["Grade 12"] || "15:00"
  };
  const [showSettings, setShowSettings] = useState(false);
  const [bellTimes, setBellTimes] = useState(defaultBellTimes);
  const [classes, setClasses] = useState([
    { id: "cls-001", grade: "Grade 8", name: "8A", teacher: "Ms Dlamini", room: "Block B - 01", learners: 32 },
    { id: "cls-002", grade: "Grade 9", name: "9A", teacher: "Mr Mokoena", room: "Block B - 03", learners: 30 },
    { id: "cls-003", grade: "Grade 10", name: "10A", teacher: "Mrs Naidoo", room: "Block C - 02", learners: 28 },
    { id: "cls-004", grade: "Grade 11", name: "11A", teacher: "Ms Khumalo", room: "Block C - 04", learners: 27 },
    { id: "cls-005", grade: "Grade 12", name: "12A", teacher: "Mr van Wyk", room: "Block D - 01", learners: 25 }
  ]);
  const [classForm, setClassForm] = useState({
    grade: "Grade 8",
    name: "",
    teacher: "",
    room: "",
    learners: ""
  });

  if (!currentSchool) {
    return (
      <DashboardLayout role="school" title="School Dashboard">
        <p style={{ padding: "2rem" }}>No school data found.</p>
      </DashboardLayout>
    );
  }

  const schoolStudents = students.filter((s) => s.schoolId === currentSchool.id);
  const schoolParentIds = [...new Set(schoolStudents.map((s) => s.parentId))];
  const schoolParents = parents.filter((p) => schoolParentIds.includes(p.id));
  const schoolDrivers = drivers.filter((d) => currentSchool.associatedDrivers?.includes(d.id));
  const schoolRequests = transportRequests.filter((r) => r.schoolId === currentSchool.id);
  const schoolAnnounce = schoolAnnouncements.filter((a) => a.schoolId === currentSchool.id);

  const handleBellTimeChange = (grade, value) => {
    setBellTimes((prev) => ({
      ...prev,
      [grade]: value
    }));
  };

  const handleClassFormChange = (event) => {
    const { name, value } = event.target;
    setClassForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddClass = (event) => {
    event.preventDefault();

    if (!classForm.name || !classForm.teacher) return;

    setClasses((prev) => [
      {
        id: `cls-${Date.now()}`,
        grade: classForm.grade,
        name: classForm.name,
        teacher: classForm.teacher,
        room: classForm.room || "To be assigned",
        learners: Number(classForm.learners) || 0
      },
      ...prev
    ]);

    setClassForm((prev) => ({
      ...prev,
      name: "",
      teacher: "",
      room: "",
      learners: ""
    }));
  };

  const updateClassField = (classId, field, value) => {
    setClasses((prev) =>
      prev.map((item) =>
        item.id === classId
          ? {
              ...item,
              [field]: field === "learners" ? Number(value) || 0 : value
            }
          : item
      )
    );
  };

  return (
    <DashboardLayout
      role="school"
      title="School Dashboard"
      subtitle={`${currentSchool.name} - ${currentSchool.address}`}
    >
      <div className="school-dashboard-toolbar">
        <div>
          <h3>Academic Setup</h3>
          <p>Manage Grades 8 to 12, add more classes, and assign class teachers.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowSettings((prev) => !prev)}
        >
          <Settings size={16} />
          {showSettings ? "Hide Settings" : "Open Settings"}
        </button>
      </div>

      {showSettings && (
        <div className="data-card animate-fade-in" style={{ marginBottom: "1.5rem" }}>
          <div className="data-card-header">
            <div>
              <h3 style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Settings size={18} /> School Settings
              </h3>
              <p className="subtitle">Frontend-only controls for grade times, classes and class teachers</p>
            </div>
          </div>

          <div className="school-settings-grid">
            <div className="school-settings-panel">
              <h4>Grade 8 to 12 Bell Times</h4>
              <p>Update dismissal times for senior grades.</p>
              <div className="school-grade-list">
                {["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"].map((grade) => (
                  <label className="school-grade-row" key={grade}>
                    <span>{grade}</span>
                    <input
                      type="time"
                      value={bellTimes[grade] || ""}
                      onChange={(event) => handleBellTimeChange(grade, event.target.value)}
                    />
                  </label>
                ))}
              </div>
              <button className="btn btn-secondary" type="button">
                <Save size={16} /> Save Grade Times
              </button>
            </div>

            <div className="school-settings-panel">
              <h4>Add Class</h4>
              <p>Create a new class and assign the class teacher.</p>
              <form onSubmit={handleAddClass} className="school-class-form">
                <select
                  name="grade"
                  value={classForm.grade}
                  onChange={handleClassFormChange}
                  className="school-settings-input"
                >
                  {["Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12"].map((grade) => (
                    <option key={grade} value={grade}>{grade}</option>
                  ))}
                </select>
                <input
                  name="name"
                  value={classForm.name}
                  onChange={handleClassFormChange}
                  className="school-settings-input"
                  placeholder="Class name e.g. 10B"
                />
                <input
                  name="teacher"
                  value={classForm.teacher}
                  onChange={handleClassFormChange}
                  className="school-settings-input"
                  placeholder="Class teacher"
                />
                <input
                  name="room"
                  value={classForm.room}
                  onChange={handleClassFormChange}
                  className="school-settings-input"
                  placeholder="Room / block"
                />
                <input
                  name="learners"
                  type="number"
                  min="0"
                  value={classForm.learners}
                  onChange={handleClassFormChange}
                  className="school-settings-input"
                  placeholder="Number of learners"
                />
                <button className="btn btn-primary" type="submit">
                  <Plus size={16} /> Add Class
                </button>
              </form>
            </div>
          </div>

          <div style={{ padding: "0 1.5rem 1.5rem" }}>
            <div className="data-card-header" style={{ padding: "0 0 1rem", borderBottom: "none" }}>
              <div>
                <h3 style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <UserSquare2 size={18} /> Classes and Teachers
                </h3>
                <p className="subtitle">{classes.length} configured classes</p>
              </div>
            </div>

            <div className="school-class-list">
              {classes.map((item) => (
                <div className="school-class-card" key={item.id}>
                  <div className="school-class-card-header">
                    <strong>{item.grade} - {item.name}</strong>
                    <span className="status-badge active">{item.learners} learners</span>
                  </div>
                  <div className="school-class-edit-grid">
                    <input
                      className="school-settings-input"
                      value={item.name}
                      onChange={(event) => updateClassField(item.id, "name", event.target.value)}
                    />
                    <input
                      className="school-settings-input"
                      value={item.teacher}
                      onChange={(event) => updateClassField(item.id, "teacher", event.target.value)}
                    />
                    <input
                      className="school-settings-input"
                      value={item.room}
                      onChange={(event) => updateClassField(item.id, "room", event.target.value)}
                    />
                    <input
                      className="school-settings-input"
                      type="number"
                      min="0"
                      value={item.learners}
                      onChange={(event) => updateClassField(item.id, "learners", event.target.value)}
                    />
                  </div>
                  <div className="school-class-meta">
                    <Edit3 size={14} /> Edit class name, class teacher, room and learner count
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-icon green">
            <Users size={20} />
          </div>

          <div className="stat-card-info">
            <h3>Parents Registered</h3>
            <div className="value">{schoolParents.length}</div>
            <div className="trend up">Active families</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon blue">
            <GraduationCap size={20} />
          </div>

          <div className="stat-card-info">
            <h3>Students Registered</h3>
            <div className="value">{schoolStudents.length}</div>
            <div className="trend up">
              {Object.keys(bellTimes).length} grades
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon amber">
            <Bus size={20} />
          </div>

          <div className="stat-card-info">
            <h3>Associated Drivers</h3>
            <div className="value">{schoolDrivers.length}</div>
            <div className="trend up">School verified</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-icon purple">
            <FileText size={20} />
          </div>

          <div className="stat-card-info">
            <h3>Transport Requests</h3>
            <div className="value">{schoolRequests.length}</div>
            <div className="trend up">
              {schoolRequests.filter((r) => r.status === "pending").length} pending
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="data-card">
          <div className="data-card-header">
            <div>
              <h3 style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                <Clock size={18} /> Grade Bell Times
              </h3>
              <p className="subtitle">Dismissal schedule by grade</p>
            </div>
          </div>

          <div style={{ padding: "0 1.5rem 1.5rem" }}>
            {Object.entries(bellTimes).map(([grade, time]) => (
              <div
                key={grade}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "0.6rem 0",
                  borderBottom: "1px solid var(--gray-100)"
                }}
              >
                <span style={{ fontWeight: 600 }}>{grade}</span>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontWeight: 700
                  }}
                >
                  {time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="data-card">
          <div className="data-card-header">
            <div>
              <h3 style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                <Megaphone size={18} /> Announcements
              </h3>
              <p className="subtitle">{schoolAnnounce.length} announcements</p>
            </div>
          </div>

          <div className="activity-feed" style={{ padding: "0 1.5rem 1rem" }}>
            {schoolAnnounce.map((ann) => (
              <div className="activity-item" key={ann.id}>
                <div className="activity-info">
                  <h4>{ann.title}</h4>
                  <p>{ann.message}</p>

                  <div className="time">
                    {new Date(ann.timestamp).toLocaleDateString("en-ZA", {
                      day: "numeric",
                      month: "short"
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
