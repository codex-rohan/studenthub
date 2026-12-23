import { useState, useEffect } from "react";
import "./StudentDashboard.css";
import {
    fetchAttendance,
    fetchResults,
    fetchCourses,
    fetchHostelInfo,
    fetchRoomRequests,
    fetchLeaveRequests,
    fetchComplaints,
    fetchMessMenu,
    fetchAnnouncements,
    fetchNotifications,
    submitRoomRequest,
    submitLeaveRequest,
    submitComplaint,
} from "../services/studentApi";

function StudentDashboard() {
    const [profileData, setProfileData] = useState(() => {
        try {
            return JSON.parse(sessionStorage.getItem("user")) || {};
        } catch {
            return {};
        }
    });
    const user = profileData;
    const [activePage, setActivePage] = useState("Dashboard");
    const [isEditing, setIsEditing] = useState(false);
    const [requestForm, setRequestForm] = useState({
        roomType: "",
        otherReason: ""
    });
    const [attendanceData, setAttendanceData] = useState([]);
    const [resultsData, setResultsData] = useState([]);
    const [coursesData, setCoursesData] = useState([]);
    const [messMenuData, setMessMenuData] = useState([]);
    const [announcementsData, setAnnouncementsData] = useState([]);
    const [roomRequestsData, setRoomRequestsData] = useState([]);
    const [leaveRequestsData, setLeaveRequestsData] = useState([]);
    const [complaintsData, setComplaintsData] = useState([]);
    const [notificationsData, setNotificationsData] = useState([]);
    const [hostelInfo, setHostelInfo] = useState(null);

    const mockAttendanceData = [
        { subject: "Mathematics", totalClasses: 40, attended: 38 },
        { subject: "Physics", totalClasses: 35, attended: 30 },
        { subject: "Chemistry", totalClasses: 38, attended: 36 },
        { subject: "English", totalClasses: 45, attended: 42 },
        { subject: "Computer Science", totalClasses: 50, attended: 48 }
    ];

    const mockResultsData = [
        { subject: "Mathematics", obtained: 45, total: 50, grade: "A" },
        { subject: "Physics", obtained: 38, total: 50, grade: "B" },
        { subject: "Chemistry", obtained: 42, total: 50, grade: "A" },
        { subject: "English", obtained: 48, total: 50, grade: "O" },
        { subject: "Computer Science", obtained: 49, total: 50, grade: "A" }
    ];

    const mockCoursesData = [
        { code: "MTH101", name: "Mathematics I", faculty: "Dr. Smith", credits: 4, semester: "1st" },
        { code: "PHY101", name: "Physics I", faculty: "Prof. Johnson", credits: 3, semester: "1st" },
        { code: "CHM101", name: "Chemistry I", faculty: "Dr. Williams", credits: 3, semester: "1st" },
        { code: "ENG101", name: "English I", faculty: "Prof. Brown", credits: 3, semester: "1st" },
        { code: "CS101", name: "Computer Science I", faculty: "Dr. Davis", credits: 4, semester: "1st" }
    ];

    const mockMessMenuData = [
        { day: "Monday", breakfast: "Poha, Tea", lunch: "Rice, Dal, Vegetable", dinner: "Roti, Subzi, Dal", breakfastTime: "7:30-9:00", lunchTime: "12:30-2:00", dinnerTime: "6:00-7:30" },
        { day: "Tuesday", breakfast: "Upma, Coffee", lunch: "Roti, Rajma", dinner: "Pulao, Raita", breakfastTime: "7:30-9:00", lunchTime: "12:30-2:00", dinnerTime: "6:00-7:30" },
        { day: "Wednesday", breakfast: "Dosa, Chutney", lunch: "Thali", dinner: "Noodles, Vegetable", breakfastTime: "7:30-9:00", lunchTime: "12:30-2:00", dinnerTime: "6:00-7:30" },
        { day: "Thursday", breakfast: "Idli, Sambar", lunch: "Biryani, Raita", dinner: "Roti, Mushroom Masala", breakfastTime: "7:30-9:00", lunchTime: "12:30-2:00", dinnerTime: "6:00-7:30" },
        { day: "Friday", breakfast: "Puri, Aloo Sabzi", lunch: "Pakora, Tea", dinner: "Poha, Chutney", breakfastTime: "7:30-9:00", lunchTime: "12:30-2:00", dinnerTime: "6:00-7:30" },
        { day: "Saturday", breakfast: "Paratha, Curd", lunch: "Sandwich, Fries", dinner: "Pizza, Nachos", breakfastTime: "8:00-9:30", lunchTime: "1:00-2:30", dinnerTime: "7:00-8:30" },
        { day: "Sunday", breakfast: "Thepla, Pickle", lunch: "Dal Bhat Chawal", dinner: "Ice Cream, Cake", breakfastTime: "8:00-9:30", lunchTime: "1:00-2:30", dinnerTime: "7:00-8:30" }
    ];

    const mockAnnouncementsData = [
        { id: 1, title: "Exam Schedule Released", date: "2024-01-15", priority: "High", content: "The exam schedule for Spring 2024 has been published. Please check your emails for details." },
        { id: 2, title: "Hostel Fee Due", date: "2024-01-10", priority: "Medium", content: "Hostel fee payment deadline extended to Jan 20th. Late fees will apply after that." },
        { id: 3, title: "Sports Day Event", date: "2024-01-05", priority: "Medium", content: "Annual Sports Day scheduled for Jan 25th. All students are invited to participate." }
    ];

    const mockRoomRequestsData = [
        { id: 1, date: "2024-01-12", reason: "Need a single room for exam preparation", status: "Pending" },
        { id: 2, date: "2024-01-05", reason: "Room change request due to roommate issues", status: "Approved" }
    ];

    const mockLeaveRequestsData = [
        { id: 1, type: "Casual Leave", from: "2024-01-15", to: "2024-01-16", reason: "Family event", status: "Pending" },
        { id: 2, type: "Medical Leave", from: "2023-12-20", to: "2023-12-22", reason: "Medical consultation", status: "Approved" }
    ];

    const mockComplaintsData = [
        { id: 1, date: "2024-01-10", category: "Room Maintenance", subject: "Water heater not working", status: "Resolved" },
        { id: 2, date: "2024-01-05", category: "General", subject: "Library hours changed", status: "Pending" }
    ];

    const mockNotificationsData = [
        { id: 1, title: "Room Allotment Confirmed", message: "Your room in Block B has been allotted. Room number B-204.", date: "2024-01-15", type: "Info", isRead: false },
        { id: 2, title: "Leave Request Approved", message: "Your casual leave request for Jan 15-16 has been approved.", date: "2024-01-14", type: "Success", isRead: true },
        { id: 3, title: "Exam Schedule Update", message: "Mathematics exam rescheduled to Feb 5th. Check revised schedule.", date: "2024-01-13", type: "Warning", isRead: false },
        { id: 4, title: "Fee Payment Reminder", message: "Hostel fee payment deadline approaching. Pay by Jan 20th to avoid late fees.", date: "2024-01-12", type: "Warning", isRead: false },
        { id: 5, title: "New Facility Available", message: "Wi-Fi has been upgraded to 100Mbps in all hostels. Enjoy faster internet.", date: "2024-01-10", type: "Info", isRead: true }
    ];

    const mockHostelInfo = {
        status: "Allotted",
        roomNumber: "B-204",
        roomType: "2-seater with Attached Bathroom",
        allotmentDate: "2023-07-15",
        amenities: ["Wi-Fi", "Fans", "Coolers", "Attached Bathroom", "Study Table"],
        warden: "Dr. Patel",
        contact: "+91-98765-43210",
        rules: [
            "No loud music after 10 PM",
            "Maintain silence in corridors",
            "Keep room clean",
            "Guest not allowed without prior permission",
            "Report any issues immediately"
        ]
    };
    const menuItems = [
        "Dashboard",
        "My Profile",
        "Attendance",
        "Results",
        "Courses",
        "Hostel",
        "Room Requests",
        "Leave Applications",
        "Complaints",
        "Mess Menu",
        "Announcements",
        "Notifications",
    ];

    useEffect(() => {
        const fetchData = async () => {
            const studentId = user?.id;
            try {
                const [att, res, course, mess, ann, room, leave, comp, hostel, notif] = await Promise.all([
                    fetchAttendance(studentId),
                    fetchResults(studentId),
                    fetchCourses(studentId),
                    fetchMessMenu(),
                    fetchAnnouncements(),
                    fetchRoomRequests(studentId),
                    fetchLeaveRequests(studentId),
                    fetchComplaints(studentId),
                    fetchHostelInfo(studentId),
                    fetchNotifications(studentId)
                ]);

                setAttendanceData(att.data || mockAttendanceData);
                setResultsData(res.data || mockResultsData);
                setCoursesData(course.data || mockCoursesData);
                setMessMenuData(mess.data || mockMessMenuData);
                setAnnouncementsData(ann.data || mockAnnouncementsData);
                setRoomRequestsData(room.data || mockRoomRequestsData);
                setLeaveRequestsData(leave.data || mockLeaveRequestsData);
                setComplaintsData(comp.data || mockComplaintsData);
                setHostelInfo(hostel.data || mockHostelInfo);
                setNotificationsData(notif.data || mockNotificationsData);
            } catch (err) {
                console.log("API unavailable, using mock data:", err.message);
                setAttendanceData(mockAttendanceData);
                setResultsData(mockResultsData);
                setCoursesData(mockCoursesData);
                setMessMenuData(mockMessMenuData);
                setAnnouncementsData(mockAnnouncementsData);
                setRoomRequestsData(mockRoomRequestsData);
                setLeaveRequestsData(mockLeaveRequestsData);
                setComplaintsData(mockComplaintsData);
                setHostelInfo(mockHostelInfo);
                setNotificationsData(mockNotificationsData);
            }
        };
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.id]);

    const roomTypes = ["1-seater", "2-seater", "3-seater", "Single with Attached Bathroom", "Double Shared Bathroom"];

    const handleSubmitRequest = async (e) => {
        e.preventDefault();
        try {
            const studentId = user?.id;
            await submitRoomRequest(studentId, {
                roomType: requestForm.roomType,
                otherReason: requestForm.otherReason
            });
            setRequestForm({ roomType: "", otherReason: "" });
        } catch (err) {
            console.error("Failed to submit request:", err.message);
        }
    };

    const [leaveForm, setLeaveForm] = useState({
        leaveType: "",
        startDate: "",
        endDate: "",
        reason: ""
    });

    const handleSubmitLeave = async (e) => {
        e.preventDefault();
        try {
            const studentId = user?.id;
            await submitLeaveRequest(studentId, {
                type: leaveForm.leaveType,
                startDate: leaveForm.startDate,
                endDate: leaveForm.endDate,
                reason: leaveForm.reason
            });
            setLeaveForm({ leaveType: "", startDate: "", endDate: "", reason: "" });
        } catch (err) {
            console.error("Failed to submit leave request:", err.message);
        }
    };

    const [complaintForm, setComplaintForm] = useState({
        category: "",
        subject: "",
        description: ""
    });

    const complaintCategories = ["Room Maintenance", "General", "Academic", "Hostel Rules", "Other"];

    const handleSubmitComplaint = async (e) => {
        e.preventDefault();
        try {
            const studentId = user?.id;
            await submitComplaint(studentId, {
                category: complaintForm.category,
                subject: complaintForm.subject,
                description: complaintForm.description
            });
            setComplaintForm({ category: "", subject: "", description: "" });
        } catch (err) {
            console.error("Failed to submit complaint:", err.message);
        }
    };

    const totalObtained = resultsData.reduce((sum, item) => sum + item.obtained, 0);
    const totalMarks = resultsData.reduce((sum, item) => sum + item.total, 0);
    const overallPercentage = totalMarks > 0 ? Math.round((totalObtained / totalMarks) * 100) : 0;
    const getOverallGrade = (percentage) => {
        if (percentage >= 90) return "O";
        if (percentage >= 80) return "A";
        if (percentage >= 70) return "B+";
        if (percentage >= 60) return "B";
        if (percentage >= 50) return "C";
        if (percentage >= 40) return "D";
        return "F";
    };

    const overallGrade = getOverallGrade(overallPercentage);

    const isAllotted = hostelInfo ? true : false;
    const pendingRequests = roomRequestsData.filter(r => r.status === "Pending").length;

    const stats = [
        { title: "Total Attendance", value: overallPercentage + "%", detail: attendanceData.length > 0 ? "Good standing" : "No data" },
        { title: "Classes Attended", value: attendanceData.reduce((sum, a) => sum + a.attended, 0), detail: "Out of " + attendanceData.reduce((sum, a) => sum + a.totalClasses, 0) + " classes" },
        { title: "Pending Requests", value: String(pendingRequests), detail: "Awaiting approval" },
        { title: "Hostel Status", value: isAllotted ? "Allocated" : "Not Allotted", detail: isAllotted ? "Room " + hostelInfo.roomNumber : "" },
    ];

    return (
        <div className="student-dashboard">
            <aside className="student-sidebar">
                <h2>Campus<span>Hub</span></h2>
                <p className="sidebar-label">STUDENT PORTAL</p>

                {menuItems.map((item) => (
                    <button
                        className={`sidebar-link ${activePage === item ? "active" : ""}`}
                        key={item}
                        onClick={() => setActivePage(item)}
                    >
                        {item}
                    </button>
                ))}

                <button
                    className="sidebar-logout"
                    onClick={() => {
                        sessionStorage.clear();
                        window.location.href = "/";
                    }}
                >
                    Log Out
                </button>
            </aside>

            <main className="student-main">
                {activePage === "My Profile" ? (
                    <section className="student-panel">
                        <h2>My Profile</h2>
                        <button
                            className="edit-profile-btn"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit Profile
                        </button>
                        {isEditing ? (
                            <div className="profile-details">
                                <label>Student Name</label>
                                <input
                                    value={profileData.full_name || ""}
                                    onChange={(e) =>
                                        setProfileData({ ...profileData, full_name: e.target.value })
                                    }
                                />

                                <label>Department</label>
                                <input
                                    value={profileData.department || ""}
                                    onChange={(e) =>
                                        setProfileData({ ...profileData, department: e.target.value })
                                    }
                                />

                                <button onClick={() => {
                                    sessionStorage.setItem("user", JSON.stringify(profileData));
                                    setIsEditing(false);
                                }}>
                                    Save Changes
                                </button>

                                <button onClick={() => setIsEditing(false)}>
                                    Cancel
                                </button>
                            </div>
                        ) : (
                            <div className="profile-details">
                                <p><strong>Student Name:</strong> {profileData.full_name}</p>
                                <p><strong>Student ID:</strong> {profileData.id}</p>
                                <p><strong>Department:</strong> {profileData.department}</p>
                                <p><strong>Institute:</strong> {profileData.institute}</p>
                                <p><strong>Semester:</strong> {profileData.semester}</p>
                            </div>
                        )}
                    </section>

                ) : activePage === "Attendance" ? (
                    <section className="student-panel">
                        <h2>My Attendance</h2>
                        <p>Subject-wise attendance overview</p>

                        <table>
                            <thead>
                                <tr>
                                    <th>Subject</th>
                                    <th>Total Classes</th>
                                    <th>Attended</th>
                                    <th>Percentage</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {attendanceData.map((item) => {
                                    const percentage = Math.round(
                                        (item.attended / item.totalClasses) * 100
                                    );

                                    return (
                                        <tr key={item.subject}>
                                            <td>{item.subject}</td>
                                            <td>{item.totalClasses}</td>
                                            <td>{item.attended}</td>
                                            <td>{percentage}%</td>
                                            <td>{percentage >= 75 ? "Good" : "Low"}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </section>

                ) : activePage === "Results" ? (
                    <section className="student-panel">
                        <h2>My Results</h2>
                        <p>Subject-wise academic performance</p>

                        <table>
                            <thead>
                                <tr>
                                    <th>Subject</th>
                                    <th>Obtained Marks</th>
                                    <th>Total Marks</th>
                                    <th>Grade</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {resultsData.map((item) => (
                                    <tr key={item.subject}>
                                        <td>{item.subject}</td>
                                        <td>{item.obtained}</td>
                                        <td>{item.total}</td>
                                        <td>{item.grade}</td>
                                        <td>
                                            <span className={`pass-fail ${item.obtained >= 40 ? "pass" : "fail"}`}>
                                                {item.obtained >= 40 ? "Pass" : "Fail"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="results-summary">
                            <p>Total Marks: <span>{totalObtained} / {totalMarks}</span></p>
                            <p>Overall Percentage: <span>{overallPercentage}%</span></p>
                            <p>Overall Grade: <span className="grade-highlight">{overallGrade}</span></p>
                        </div>
                    </section>

                ) : activePage === "Courses" ? (
                    <section className="student-panel">
                        <h2>My Courses</h2>
                        <p>Current semester course roster</p>

                        <table>
                            <thead>
                                <tr>
                                    <th>Course Code</th>
                                    <th>Course Name</th>
                                    <th>Faculty</th>
                                    <th>Credits</th>
                                    <th>Semester</th>
                                </tr>
                            </thead>

                            <tbody>
                                {coursesData.map((item) => (
                                    <tr key={item.code}>
                                        <td>{item.code}</td>
                                        <td>{item.name}</td>
                                        <td>{item.faculty}</td>
                                        <td>{item.credits}</td>
                                        <td>{item.semester}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                ) : activePage === "Hostel" ? (
                    <section className="student-panel">
                        <h2>Hostel Information</h2>
                        <p>Room allocation and details</p>

                        {!hostelInfo ? (
                            <div className="hostel-not-allotted">
                                <h3>Room Status: Not Allotted</h3>
                                <p>You have not been allotted a hostel room yet. Please check back later or contact the hostel office.</p>
                            </div>
                        ) : (
                            <div className="hostel-summary">
                                <div className="hostel-status">
                                    <h3>Status: {hostelInfo.status}</h3>
                                    <p className="room-number">Room {hostelInfo.roomNumber}</p>
                                    <p className="room-details">{hostelInfo.roomType}</p>
                                    <p><strong>Allotment Date:</strong> {hostelInfo.allotmentDate}</p>
                                </div>

                                <div className="hostel-amenities">
                                    <h3>Amenities</h3>
                                    <ul>
                                        {hostelInfo.amenities.map((amenity) => (
                                            <li key={amenity}>{amenity}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {hostelInfo && (
                            <>
                                <div className="hostel-contact">
                                    <h3>Warden Contact</h3>
                                    <p><strong>Name:</strong> {hostelInfo.warden}</p>
                                    <p><strong>Phone:</strong> {hostelInfo.contact}</p>
                                </div>

                                <div className="hostel-rules">
                                    <h3>Important Rules</h3>
                                    <ol>
                                        {hostelInfo.rules.map((rule, index) => (
                                            <li key={index}>{rule}</li>
                                        ))}
                                    </ol>
                                </div>
                            </>
                        )}
                    </section>

                ) : activePage === "Room Requests" ? (
                    <section className="student-panel">
                        <h2>Room Requests</h2>
                        <p>Request a room change or check your request history</p>

                        <div className="room-requests-form">
                            <h3>Submit New Request</h3>
                            <form onSubmit={handleSubmitRequest}>
                                <div className="form-group">
                                    <label htmlFor="roomType">Desired Room Type</label>
                                    <select
                                        id="roomType"
                                        value={requestForm.roomType}
                                        onChange={(e) => setRequestForm({...requestForm, roomType: e.target.value})}
                                    >
                                        <option value="">Select room type</option>
                                        {roomTypes.map((type) => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="reason">Reason for Request</label>
                                    <textarea
                                        id="reason"
                                        value={requestForm.otherReason}
                                        onChange={(e) => setRequestForm({...requestForm, otherReason: e.target.value})}
                                        placeholder="Please describe your reason for the room change..."
                                        rows="3"
                                    ></textarea>
                                </div>

                                <button type="submit" className="request-submit-btn">Submit Request</button>
                            </form>
                        </div>

                        <div className="room-requests-history">
                            <h3>Request History</h3>
                            {roomRequestsData.length === 0 ? (
                                <p>No previous requests found.</p>
                            ) : (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Date</th>
                                            <th>Reason</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {roomRequestsData.map((req) => (
                                            <tr key={req.id}>
                                                <td>#{req.id}</td>
                                                <td>{req.date}</td>
                                                <td>{req.reason}</td>
                                                <td>
                                                    <span className={`status-badge ${req.status.toLowerCase()}`}>
                                                        {req.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </section>

                ) : activePage === "Leave Applications" ? (
                    <section className="student-panel">
                        <h2>Leave Applications</h2>
                        <p>Apply for leave and track your requests</p>

                        <div className="leave-form-container">
                            <h3>Apply for Leave</h3>
                            <form onSubmit={handleSubmitLeave}>
                                <div className="form-group">
                                    <label htmlFor="leaveType">Leave Type</label>
                                    <select
                                        id="leaveType"
                                        value={leaveForm.leaveType}
                                        onChange={(e) => setLeaveForm({...leaveForm, leaveType: e.target.value})}
                                    >
                                        <option value="">Select leave type</option>
                                        <option value="Casual Leave">Casual Leave</option>
                                        <option value="Medical Leave">Medical Leave</option>
                                        <option value="Special Leave">Special Leave</option>
                                    </select>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="startDate">Start Date</label>
                                        <input
                                            type="date"
                                            id="startDate"
                                            value={leaveForm.startDate}
                                            onChange={(e) => setLeaveForm({...leaveForm, startDate: e.target.value})}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="endDate">End Date</label>
                                        <input
                                            type="date"
                                            id="endDate"
                                            value={leaveForm.endDate}
                                            onChange={(e) => setLeaveForm({...leaveForm, endDate: e.target.value})}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="reason">Reason</label>
                                    <textarea
                                        id="reason"
                                        value={leaveForm.reason}
                                        onChange={(e) => setLeaveForm({...leaveForm, reason: e.target.value})}
                                        placeholder="Please describe your reason for the leave..."
                                        rows="3"
                                    ></textarea>
                                </div>

                                <button type="submit" className="request-submit-btn">Submit Request</button>
                            </form>
                        </div>

                        <div className="leave-history">
                            <h3>Leave Request History</h3>
                            {leaveRequestsData.length === 0 ? (
                                <p>No previous leave requests found.</p>
                            ) : (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Type</th>
                                            <th>From</th>
                                            <th>To</th>
                                            <th>Reason</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {leaveRequestsData.map((req) => (
                                            <tr key={req.id}>
                                                <td>#{req.id}</td>
                                                <td>{req.type}</td>
                                                <td>{req.from}</td>
                                                <td>{req.to}</td>
                                                <td>{req.reason}</td>
                                                <td>
                                                    <span className={`status-badge ${req.status.toLowerCase()}`}>
                                                        {req.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </section>

                ) : activePage === "Complaints" ? (
                    <section className="student-panel">
                        <h2>Submit Complaint</h2>
                        <p>Report issues or raise concerns</p>

                        <div className="complaints-form">
                            <h3>Submit New Complaint</h3>
                            <form onSubmit={handleSubmitComplaint}>
                                <div className="form-group">
                                    <label htmlFor="category">Category</label>
                                    <select
                                        id="category"
                                        value={complaintForm.category}
                                        onChange={(e) => setComplaintForm({...complaintForm, category: e.target.value})}
                                    >
                                        <option value="">Select category</option>
                                        {complaintCategories.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        value={complaintForm.subject}
                                        onChange={(e) => setComplaintForm({...complaintForm, subject: e.target.value})}
                                        placeholder="Brief subject for your complaint..."
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="description">Description</label>
                                    <textarea
                                        id="description"
                                        value={complaintForm.description}
                                        onChange={(e) => setComplaintForm({...complaintForm, description: e.target.value})}
                                        placeholder="Please provide detailed description of your complaint..."
                                        rows="4"
                                    ></textarea>
                                </div>

                                <button type="submit" className="request-submit-btn">Submit Complaint</button>
                            </form>
                        </div>

                        <div className="complaints-history">
                            <h3>Previous Complaints</h3>
                            {complaintsData.length === 0 ? (
                                <p>No previous complaints found.</p>
                            ) : (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Date</th>
                                            <th>Category</th>
                                            <th>Subject</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {complaintsData.map((comp) => (
                                            <tr key={comp.id}>
                                                <td>#{comp.id}</td>
                                                <td>{comp.date}</td>
                                                <td>{comp.category}</td>
                                                <td>{comp.subject}</td>
                                                <td>
                                                    <span className={`status-badge ${comp.status.toLowerCase()}`}>
                                                        {comp.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </section>

                ) : activePage === "Mess Menu" ? (
                    <section className="student-panel">
                        <h2>Mess Menu</h2>
                        <p>Weekly hostel mess meal plan</p>

                        <table className="mess-menu-table">
                            <thead>
                                <tr>
                                    <th>Day</th>
                                    <th>Breakfast</th>
                                    <th>Lunch</th>
                                    <th>Dinner</th>
                                </tr>
                            </thead>

                            <tbody>
                                {messMenuData.map((menu) => (
                                    <tr key={menu.day}>
                                        <td>
                                            <strong>{menu.day}</strong>
                                        </td>
                                        <td>
                                            {menu.breakfast}<br />
                                            <small>{menu.breakfastTime}</small>
                                        </td>
                                        <td>
                                            {menu.lunch}<br />
                                            <small>{menu.lunchTime}</small>
                                        </td>
                                        <td>
                                            {menu.dinner}<br />
                                            <small>{menu.dinnerTime}</small>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                ) : activePage === "Announcements" ? (
                    <section className="student-panel">
                        <h2>Announcements</h2>
                        <p>Latest campus notices and updates</p>

                        <table className="announcements-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Date</th>
                                    <th>Priority</th>
                                    <th>Content</th>
                                </tr>
                            </thead>
                            <tbody>
                                {announcementsData.map((announcement) => (
                                    <tr key={announcement.id}>
                                        <td><strong>{announcement.title}</strong></td>
                                        <td>{announcement.date}</td>
                                        <td>
                                            <span className={`status-badge ${announcement.priority.toLowerCase()}`}>
                                                {announcement.priority}
                                            </span>
                                        </td>
                                        <td>{announcement.content}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                ) : activePage === "Notifications" ? (
                    <section className="student-panel">
                        <h2>Notifications</h2>
                        <p>Your recent campus alerts and updates</p>

                        <table className="notifications-table">
                            <thead>
                                <tr>
                                    <th>Type</th>
                                    <th>Title</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {notificationsData.map((notification) => (
                                    <tr key={notification.id} className={notification.isRead ? "read" : "unread"}>
                                        <td>
                                            <span className={`type-badge ${notification.type.toLowerCase()}`}>
                                                {notification.type}
                                            </span>
                                        </td>
                                        <td>{notification.title}</td>
                                        <td>{notification.date}</td>
                                        <td>
                                            <span className={`status-badge ${notification.isRead ? "read" : "unread"}`}>
                                                {notification.isRead ? "Read" : "Unread"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                ) : (
                    <>

                        <header className="student-topbar">
                            <div>
                                <h2>Student Dashboard</h2>
                                <p>Welcome back! Here's your campus overview.</p>
                            </div>
                            <div className="student-user">{user?.full_name}</div>
                        </header>

                        <section className="student-welcome">
                            <h1>Hello, {user?.full_name} 👋</h1>
                            <p>Stay updated with your academics and campus activities.</p>
                        </section>

                        <section className="student-stats">
                            {stats.map((stat) => (
                                <div className="student-stat-card" key={stat.title}>
                                    <p>{stat.title}</p>
                                    <h2>{stat.value}</h2>
                                    <small>{stat.detail}</small>
                                </div>
                            ))}
                        </section>

                        <section className="student-content-grid">
                            <div className="student-panel">
                                <h3>Attendance Overview</h3>
                                <div className="attendance-placeholder">
                                    <strong>{overallPercentage}%</strong>
                                    <p>Overall Attendance</p>
                                </div>
                            </div>

                            <div className="student-panel">
                                <h3>Quick Actions</h3>
                                <button onClick={() => setActivePage("Leave Applications")}>Apply for Leave</button>
                                <button onClick={() => setActivePage("Room Requests")}>Request Hostel Room</button>
                                <button onClick={() => setActivePage("Complaints")}>Submit a Complaint</button>
                                <button onClick={() => setActivePage("Results")}>View Results</button>
                            </div>
                        </section>

                        <section className="student-panel student-table-panel">
                            <h3>Recent Attendance</h3>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Subject</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {attendanceData.slice(0, 3).map((item, idx) => (
                                        <tr key={idx}>
                                            <td>{item.subject}</td>
                                            <td>{item.date || "N/A"}</td>
                                            <td className={item.status ? item.status.toLowerCase() : "present"}>
                                                {item.status || "Present"}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}

export default StudentDashboard;