const API_URL = "http://localhost:5001/api";

export async function fetchUser(studentId) {
    const response = await fetch(`${API_URL}/students/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch student data");
    return data;
}

export async function fetchAttendance(studentId) {
    const response = await fetch(`${API_URL}/attendance/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch attendance");
    return data;
}

export async function fetchResults(studentId) {
    const response = await fetch(`${API_URL}/results/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch results");
    return data;
}

export async function fetchCourses(studentId) {
    const response = await fetch(`${API_URL}/courses/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch courses");
    return data;
}

export async function fetchHostelInfo(studentId) {
    const response = await fetch(`${API_URL}/hostel/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch hostel info");
    return data;
}

export async function fetchRoomRequests(studentId) {
    const response = await fetch(`${API_URL}/room-requests/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch room requests");
    return data;
}

export async function submitRoomRequest(studentId, requestData) {
    const response = await fetch(`${API_URL}/room-requests/${studentId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to submit room request");
    return data;
}

export async function fetchLeaveRequests(studentId) {
    const response = await fetch(`${API_URL}/leave-requests/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch leave requests");
    return data;
}

export async function submitLeaveRequest(studentId, leaveData) {
    const response = await fetch(`${API_URL}/leave-requests/${studentId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leaveData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to submit leave request");
    return data;
}

export async function fetchComplaints(studentId) {
    const response = await fetch(`${API_URL}/complaints/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch complaints");
    return data;
}

export async function submitComplaint(studentId, complaintData) {
    const response = await fetch(`${API_URL}/complaints/${studentId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(complaintData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to submit complaint");
    return data;
}

export async function fetchMessMenu() {
    const response = await fetch(`${API_URL}/mess-menu`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch mess menu");
    return data;
}

export async function fetchAnnouncements() {
    const response = await fetch(`${API_URL}/announcements`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch announcements");
    return data;
}

export async function fetchNotifications(studentId) {
    const response = await fetch(`${API_URL}/notifications/${studentId}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch notifications");
    return data;
}