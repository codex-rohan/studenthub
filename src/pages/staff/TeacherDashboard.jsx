import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../StaffDashboard.css';

const TeacherDashboard = ({ profileData }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('staffProfile');
    navigate('/');
  };

  const [activeTab, setActiveTab] = useState("My Students");

  const mockStudents = [
    { id: "STU001", name: "Rahul Sharma", class: "CS - 3rd Sem", attendance: "85%", performance: "Good" },
    { id: "STU003", name: "Amit Kumar", class: "CS - 3rd Sem", attendance: "92%", performance: "Excellent" },
  ];

  const mockDoubts = [
    { id: 1, student: "Rahul Sharma", subject: "Data Structures", doubt: "How does binary search tree deletion work?", status: "Unresolved" },
    { id: 2, student: "Amit Kumar", subject: "Algorithms", doubt: "Clarification needed on Dynamic Programming knapsack state.", status: "Resolved" },
  ];

  return (
    <div className="staff-dashboard">
      <div className="staff-sidebar">
        <h2>Campus<span>Hub</span></h2>
        <span className="sidebar-label">TEACHER MENU</span>
        {["My Students", "Student Doubts / Queries", "Mark Attendance", "Results Entry"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`sidebar-link ${activeTab === tab ? 'active' : ''}`}
          >
            {tab}
          </button>
        ))}
        <button className="sidebar-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="staff-main">
        <div className="staff-topbar">
          <div>
            <h2>{activeTab}</h2>
            <p>Academic & Student Management</p>
          </div>
          <div className="staff-user">
            <div>{profileData?.name}</div>
            <div className="staff-role-badge">TEACHER</div>
          </div>
        </div>

        {activeTab === "My Students" && (
          <div className="staff-panel">
            <h3>My Assigned Class & Students</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>ID</th><th>Name</th><th>Class</th><th>Attendance</th><th>Performance</th></tr>
                </thead>
                <tbody>
                  {mockStudents.map(s => (
                    <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.class}</td><td>{s.attendance}</td><td>{s.performance}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Student Doubts / Queries" && (
          <div className="staff-panel">
            <h3>Academic Doubts & Student Queries</h3>
            <div className="staff-actions">
              {mockDoubts.map(d => (
                <div key={d.id} className="staff-stat-card" style={{ textAlign: 'left' }}>
                  <h4>{d.subject}: {d.doubt}</h4>
                  <p><strong>Asked by:</strong> {d.student}</p>
                  <p><strong>Status:</strong>
                    <span className={`status-badge ${d.status === 'Resolved' ? 'approved' : 'pending'}`} style={{ marginLeft: '10px' }}>
                      {d.status}
                    </span>
                  </p>
                  {d.status === 'Unresolved' && (
                    <button className="request-submit-btn" style={{ marginTop: '10px' }} onClick={() => alert("Doubt answer portal opening...")}>
                      Reply to Student
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Mark Attendance" && (
          <div className="staff-panel">
            <h3>Class Attendance Sheet</h3>
            <p style={{ marginBottom: '20px' }}>Select date and mark student present/absent status.</p>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>ID</th><th>Name</th><th>Attendance Status</th></tr>
                </thead>
                <tbody>
                  {mockStudents.map(s => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.name}</td>
                      <td>
                        <select className="form-group" style={{ width: 'auto', padding: '5px' }} defaultValue="Present">
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                          <option value="Leave">Late/Excused</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="request-submit-btn" style={{ marginTop: '20px' }} onClick={() => alert("Attendance Saved!")}>Save Attendance</button>
          </div>
        )}

        {activeTab === "Results Entry" && (
          <div className="staff-panel">
            <h3>Enter Exam / Assignment Marks</h3>
            <div className="results-form">
              <form onSubmit={(e) => { e.preventDefault(); alert("Results Published!"); }}>
                <div className="form-group" style={{ maxWidth: '300px' }}>
                  <label>Select Subject</label>
                  <select>
                    <option>Data Structures</option>
                    <option>Algorithms</option>
                  </select>
                </div>
                <div className="student-table-panel">
                  <table>
                    <thead>
                      <tr><th>Student ID</th><th>Name</th><th>Marks (Out of 100)</th></tr>
                    </thead>
                    <tbody>
                      {mockStudents.map(s => (
                        <tr key={s.id}>
                          <td>{s.id}</td>
                          <td>{s.name}</td>
                          <td>
                            <input type="number" max="100" min="0" placeholder="0-100" style={{ width: '100px' }} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button type="submit" className="request-submit-btn" style={{ marginTop: '20px' }}>Submit Results</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;
