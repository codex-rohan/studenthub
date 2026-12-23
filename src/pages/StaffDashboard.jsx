import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminDashboard from "./staff/AdminDashboard";
import TeacherDashboard from "./staff/TeacherDashboard";
import WardenDashboard from "./staff/WardenDashboard";
import "./StaffDashboard.css";

function StaffDashboard() {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("staffProfile");
    if (!stored) {
      console.log("StaffDashboard: No session found, redirecting to login");
      navigate("/");
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      console.log("StaffDashboard: Loaded profile from sessionStorage:", parsed);

      const validRoles = ["admin", "teacher", "warden"];
      const normalizedRole = (parsed.role || "").toLowerCase().trim();

      if (!validRoles.includes(normalizedRole)) {
        console.warn(`StaffDashboard: Invalid role "${parsed.role}", expected one of: ${validRoles.join(", ")}`);
        navigate("/");
        return;
      }

      setProfileData({ ...parsed, role: normalizedRole });
    } catch (e) {
      console.log("StaffDashboard: Invalid session data:", e);
      navigate("/");
    }
  }, [navigate]);

  if (!profileData) {
    return null;
  }

  const renderDashboard = () => {
    switch (profileData.role) {
      case "admin":
        return <AdminDashboard profileData={profileData} />;
      case "teacher":
        return <TeacherDashboard profileData={profileData} />;
      case "warden":
        return <WardenDashboard profileData={profileData} />;
      default:
        console.warn(`StaffDashboard: Unknown role "${profileData.role}", defaulting to Admin`);
        return <AdminDashboard profileData={profileData} />;
    }
  };

  return (
    <div className="staff-dashboard">
      {renderDashboard()}
    </div>
  );
}

export default StaffDashboard;