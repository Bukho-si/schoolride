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
  Megaphone
} from "lucide-react";

export default function SchoolDashboard() {

  const currentSchool = schools?.[0];

  if (!currentSchool) {
    return (
      <DashboardLayout role="school" title="School Dashboard">
        <p style={{ padding: "2rem" }}>No school data found.</p>
      </DashboardLayout>
    );
  }

  const schoolStudents = students.filter(
    (s) => s.schoolId === currentSchool.id
  );

  const schoolParentIds = [...new Set(schoolStudents.map((s) => s.parentId))];

  const schoolParents = parents.filter((p) =>
    schoolParentIds.includes(p.id)
  );

  const schoolDrivers = drivers.filter((d) =>
    currentSchool.associatedDrivers?.includes(d.id)
  );

  const schoolRequests = transportRequests.filter(
    (r) => r.schoolId === currentSchool.id
  );

  const schoolAnnounce = schoolAnnouncements.filter(
    (a) => a.schoolId === currentSchool.id
  );

  return (
    <DashboardLayout
      role="school"
      title="School Dashboard"
      subtitle={`${currentSchool.name} — ${currentSchool.address}`}
    >

      {/* Stats */}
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
              {Object.keys(currentSchool.bellTimes).length} grades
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

        {/* Bell Times */}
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

            {Object.entries(currentSchool.bellTimes).map(([grade, time]) => (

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


        {/* Announcements */}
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