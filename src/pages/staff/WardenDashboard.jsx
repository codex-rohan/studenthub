import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../StaffDashboard.css';

const WardenDashboard = ({ profileData }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('staffProfile');
    navigate('/');
  };

  const [activeTab, setActiveTab] = useState("Allotted Students");

  const mockHostelStudents = [
    { id: "STU001", name: "Rahul Sharma", block: "Block A", room: "101", status: "Occupied" },
    { id: "STU002", name: "Amit Kumar", block: "Block A", room: "102", status: "Occupied" },
  ];

  const mockLeaveApps = [
    { id: 1, student: "Rahul Sharma", room: "101", from: "2024-02-01", to: "2024-02-05", reason: "Home visit for festival", status: "Pending" },
    { id: 2, student: "Amit Kumar", room: "102", from: "2024-01-20", to: "2024-01-22", reason: "Medical checkup", status: "Approved" },
  ];

  const mockRoomApps = [
    { id: 1, student: "Sneha Roy", dept: "Civil", prefBlock: "Block B", status: "Pending" },
  ];

  return (
    <div className="staff-dashboard">
      <div className="staff-sidebar">
        <h2>Campus<span>Hub</span></h2>
        <span className="sidebar-label">WARDEN MENU</span>
        {["Allotted Students", "Hostel Records", "Hostel Applications", "Leave Applications"].map((tab) => (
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
            <p>Hostel & Residence Management</p>
          </div>
          <div className="staff-user">
            <div>{profileData?.name}</div>
            <div className="staff-role-badge">WARDEN</div>
          </div>
        </div>

        {activeTab === "Allotted Students" && (
          <div className="staff-panel">
            <h3>Hostel Residents & Room Allotments</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>Student ID</th><th>Name</th><th>Block</th><th>Room No</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {mockHostelStudents.map(s => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.name}</td>
                      <td>{s.block}</td>
                      <td>{s.room}</td>
                      <td>
                        <span className="status-badge active">{s.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Hostel Records" && (
          <div className="staff-panel">
            <h3>Hostel Blocks & Infrastructure Status</h3>
            <div className="hostel-summary">
              <div className="hostel-block-card">
                <h4>Block A (Boys Hostel)</h4>
                <p><strong>Total Capacity:</strong> 50 Rooms</p>
                <p><strong>Occupied:</strong> 45 Rooms</p>
                <p><strong>Vacant:</strong> 5 Rooms</p>
              </div>
              <div className="hostel-block-card">
                <h4>Maintenance Overview</h4>
                <p><strong>Pending Repairs:</strong> 2 (Plumbing, Electrical)</p>
                <p><strong>Inspection:</strong> Passed</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Hostel Applications" && (
          <div className="staff-panel">
            <h3>New Hostel Allotment Requests</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>App ID</th><th>Student</th><th>Department</th><th>Preferred Block</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {mockRoomApps.map(a => (
                    <tr key={a.id}>
                      <td>#{a.id}</td>
                      <td>{a.student}</td>
                      <td>{a.dept}</td>
                      <td>{a.prefBlock}</td>
                      <td>
                        <button className="request-submit-btn" style={{ padding: '6px 12px', fontSize: '13px' }} onClick={() => alert(`Allotted room for ${a.student}`)}>
                          Approve & Allot Room
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Leave Applications" && (
          <div className="staff-panel">
            <h3>Student Outstation & Night-out Leave Requests</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>ID</th><th>Student</th><th>Room</th><th>Duration</th><th>Reason</th><th>Status / Action</th></tr>
                </thead>
                <tbody>
                  {mockLeaveApps.map(l => (
                    <tr key={l.id}>
                      <td>#{l.id}</td>
                      <td>{l.student}</td>
                      <td>{l.room}</td>
                      <td>{l.from} to {l.to}</td>
                      <td>{l.reason}</td>
                      <td>
                        {l.status === 'Pending' ? (
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="request-submit-btn" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => alert("Leave Approved")}>
                              Approve
                            </button>
                            <button className="sidebar-logout" style={{ padding: '4px 10px', fontSize: '12px', marginTop: 0 }} onClick={() => alert("Leave Rejected")}>
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="status-badge approved">{l.status}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WardenDashboard;
