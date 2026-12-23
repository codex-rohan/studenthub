import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../StaffDashboard.css';

const AdminDashboard = ({ profileData }) => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('staffProfile');
    navigate("/");
  };

  // Mock data for Admin
  const mockStudents = [
    { id: "STU001", name: "Rahul Sharma", dept: "CS", year: "3rd", hostel: "Block A-101" },
    { id: "STU002", name: "Priya Patel", dept: "ECE", year: "2nd", hostel: "Block B-202" },
  ];

  const mockTeachers = [
    { id: "TCH001", name: "Dr. Ankit Verma", dept: "CS", subject: "Data Structures" },
    { id: "TCH002", name: "Prof. Sunita Rao", dept: "ECE", subject: "Circuits" },
  ];

  const mockHostels = [
    { block: "Block A (Boys)", totalRooms: 50, occupied: 45, warden: "Mr. Rajesh Kumar" },
    { block: "Block B (Girls)", totalRooms: 40, occupied: 38, warden: "Mrs. Meena Sharma" },
  ];

  const mockWardens = [
    { id: "WRD001", name: "Rajesh Kumar", block: "Block A", phone: "9876543210" },
    { id: "WRD002", name: "Meena Sharma", block: "Block B", phone: "9876543211" },
  ];

  const mockComplaints = [
    { id: 1, student: "Rahul Sharma", type: "Hostel", issue: "Water leak in room 101", status: "Pending" },
    { id: 2, student: "Priya Patel", type: "Academic", issue: "Marks discrepancy in Maths", status: "Resolved" },
  ];

  return (
    <div className="staff-dashboard">
      <div className="staff-sidebar">
        <h2>Campus<span>Hub</span></h2>
        <span className="sidebar-label">MAIN MENU</span>
        {["Dashboard", "Student Records", "Teacher Records", "Hostel Records", "Warden Records", "Announcements", "Complaints"].map((tab) => (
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
            <p>Welcome back, Admin Panel</p>
          </div>
          <div className="staff-user">
            <div>{profileData?.name}</div>
            <div className="staff-role-badge">ADMIN</div>
          </div>
        </div>

        {activeTab === "Dashboard" && (
          <div className="staff-panel">
            <div className="staff-welcome">
              <h1>Welcome to Admin Dashboard</h1>
              <p>Manage campus students, faculty, and hostel operations from one central place.</p>
            </div>
            <div className="staff-stats">
              <div className="staff-stat-card">
                <p>Total Students</p>
                <h2>1,250</h2>
                <small>+12 this month</small>
              </div>
              <div className="staff-stat-card">
                <p>Total Teachers</p>
                <h2>45</h2>
                <small>Active Faculty</small>
              </div>
              <div className="staff-stat-card">
                <p>Hostel Occupancy</p>
                <h2>83 / 90</h2>
                <small>Rooms Allotted</small>
              </div>
              <div className="staff-stat-card">
                <p>Complaints</p>
                <h2>{mockComplaints.filter(c => c.status === "Pending").length}</h2>
                <small>Pending Action</small>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Student Records" && (
          <div className="staff-panel">
            <h3>All Student Records</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>ID</th><th>Name</th><th>Department</th><th>Year</th><th>Hostel</th></tr>
                </thead>
                <tbody>
                  {mockStudents.map(s => (
                    <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.dept}</td><td>{s.year}</td><td>{s.hostel}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Teacher Records" && (
          <div className="staff-panel">
            <h3>Faculty & Teacher Directory</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>ID</th><th>Name</th><th>Department</th><th>Subject</th></tr>
                </thead>
                <tbody>
                  {mockTeachers.map(t => (
                    <tr key={t.id}><td>{t.id}</td><td>{t.name}</td><td>{t.dept}</td><td>{t.subject}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Hostel Records" && (
          <div className="staff-panel">
            <h3>Hostel Infrastructure & Occupancy</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>Block</th><th>Total Rooms</th><th>Occupied</th><th>Assigned Warden</th></tr>
                </thead>
                <tbody>
                  {mockHostels.map(h => (
                    <tr key={h.block}><td>{h.block}</td><td>{h.totalRooms}</td><td>{h.occupied}</td><td>{h.warden}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Warden Records" && (
          <div className="staff-panel">
            <h3>Warden Directory</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>ID</th><th>Name</th><th>Assigned Block</th><th>Contact Phone</th></tr>
                </thead>
                <tbody>
                  {mockWardens.map(w => (
                    <tr key={w.id}><td>{w.id}</td><td>{w.name}</td><td>{w.block}</td><td>{w.phone}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Announcements" && (
          <div className="staff-panel">
            <h3>Post Broadcast Announcement</h3>
            <div className="announcements-form">
              <form onSubmit={(e) => { e.preventDefault(); alert("Announcement Broadcasted to All!"); }}>
                <div className="form-group">
                  <label>Title</label>
                  <input type="text" placeholder="Enter announcement title" required />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea placeholder="Write your announcement here..." rows="4" required></textarea>
                </div>
                <button type="submit" className="request-submit-btn">Post to All Portals</button>
              </form>
            </div>
          </div>
        )}

        {activeTab === "Complaints" && (
          <div className="staff-panel">
            <h3>All Campus & Hostel Complaints</h3>
            <div className="student-table-panel">
              <table>
                <thead>
                  <tr><th>ID</th><th>Student</th><th>Category</th><th>Issue</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {mockComplaints.map(c => (
                    <tr key={c.id}>
                      <td>{c.id}</td>
                      <td>{c.student}</td>
                      <td>{c.type}</td>
                      <td>{c.issue}</td>
                      <td>
                        <span className={`status-badge ${c.status.toLowerCase()}`}>
                          {c.status}
                        </span>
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

export default AdminDashboard;
