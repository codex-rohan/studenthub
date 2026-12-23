
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StaffLogin() {

    const [message, setMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [staffId, setStaffId] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const mockRoles = ["admin", "teacher", "warden"];

    const generateMockStaffId = (role) => {
        const rolePrefix = {
            admin: "ADM",
            teacher: "FAC",
            warden: "WAR"
        }[role] || "STF";
        const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `${rolePrefix}${randomNum}@campushub.edu`;
    };

    function handleLogin(event) {
        event.preventDefault();

        if (!staffId || !password) {
            setMessage("Please enter your staff ID and password.");
            return;
        }

        let role = mockRoles[Math.floor(Math.random() * mockRoles.length)];
        let staffIdValue = staffId;

        if (staffId.toLowerCase() === "mock:admin") {
            role = "admin";
            staffIdValue = generateMockStaffId("admin");
        } else if (staffId.toLowerCase() === "mock:teacher") {
            role = "teacher";
            staffIdValue = generateMockStaffId("teacher");
        } else if (staffId.toLowerCase() === "mock:warden") {
            role = "warden";
            staffIdValue = generateMockStaffId("warden");
        }

        const profileData = {
            name: staffIdValue.split("@")[0] || "Staff Member",
            role: role,
            email: staffIdValue,
            staffId: staffIdValue
        };

        sessionStorage.setItem("staffProfile", JSON.stringify(profileData));

        setMessage(`Login successful! Assigned ID: ${staffIdValue} (${role.toUpperCase()})`);

        setTimeout(() => {
            navigate("/staff-dashboard");
        }, 1000);
    }

    return (
        <div className="login-page">

            <div className="login-card">

                <h2 className="logo">
                    Campus<span>Hub</span>
                </h2>

                <div className="login-icon">🏢</div>

                <h1>Staff Login</h1>

                <p className="login-description">
                    Welcome back! Sign in to access your staff dashboard.
                </p>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label htmlFor="staffId">
                            Staff ID or Email
                        </label>

                        <input
                            type="text"
                            id="staffId"
                            placeholder="Enter your staff ID or email"
                            value={staffId}
                            onChange={(e) => setStaffId(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="staffPassword">
                            Password
                        </label>

                        <div className="password-container">

                            <input
                                type={showPassword ? "text" : "password"}
                                id="staffPassword"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>
                    </div>

                    <button type="submit" className="login-button">
                        Sign In
                    </button>

                </form>

                {message && (
                    <p className="login-message">
                        {message}
                    </p>
                )}

                <p className="staff-note">
                    Your role (Admin, Faculty or Warden) will be
                    identified automatically after authentication.
                </p>

                <div className="mock-ids-note">
                    <p><strong>Quick Test IDs:</strong></p>
                    <p>Enter in Staff ID field:</p>
                    <ul>
                        <li><code>mock:admin</code> - Login as Admin (all access)</li>
                        <li><code>mock:teacher</code> - Login as Teacher (academic portal)</li>
                        <li><code>mock:warden</code> - Login as Warden (hostel portal)</li>
                    </ul>
                </div>

                <a href="/" className="back-link">
                    ← Back to Homepage
                </a>

            </div>

        </div>
    );
}

export default StaffLogin;
