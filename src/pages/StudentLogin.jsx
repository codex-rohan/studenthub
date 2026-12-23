
import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { loginUser } from "../services/auth";

function StudentLogin() {
    const navigate = useNavigate();

    // Store the student ID or email
    const [studentId, setStudentId] = useState("");

    // Store the password
    const [password, setPassword] = useState("");

    // Store the login message
    const [message, setMessage] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    // Handle form submission
    async function handleLogin(event) {
        event.preventDefault();

        if (!studentId || !password) {
            setMessage("Please enter your ID and password.");
            return;
        }

        try {
            setLoading(true);
            setMessage("Signing in...");

            const students = {
                STU001: {
                    id: "STU001",
                    full_name: "Rohan Nag",
                    department: "CSDA",
                    institute: "IIT Patna",
                    semester: "6th Semester",
                    role: "STUDENT"
                },
                STU002: {
                    id: "STU002",
                    full_name: "Amit Kumar",
                    department: "CSE",
                    institute: "IIT Patna",
                    semester: "4th Semester",
                    role: "STUDENT"
                },
                STU003: {
                    id: "STU003",
                    full_name: "Priya Sharma",
                    department: "ECE",
                    institute: "IIT Patna",
                    semester: "5th Semester",
                    role: "STUDENT"
                }
            };

            const data = {
                token: "demo-student-token",
                user: students[studentId]
            };

            if (!data.user) {
                setMessage("Student not found. Please check your ID.");
                return;
            }

            sessionStorage.setItem("token", data.token);
            sessionStorage.setItem("user", JSON.stringify(data.user));

            setMessage(`Welcome, ${data.user.full_name}! Login successful.`);
            navigate("/student-dashboard");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-page">

            <div className="login-card">

                <h2 className="logo">
                    Campus<span>Hub</span>
                </h2>

                <div className="login-icon">🎓</div>

                <h1>Student Login</h1>

                <p className="login-description">
                    Welcome back! Sign in to access your student dashboard.
                </p>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label htmlFor="studentId">
                            Student ID or Email
                        </label>

                        <input
                            type="text"
                            id="studentId"
                            placeholder="Enter your student ID or email"
                            value={studentId}
                            onChange={(event) => setStudentId(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="studentPassword">
                            Password
                        </label>

                        <div className="password-container">

                            <input
                                type={showPassword ? "text" : "password"}
                                id="studentPassword"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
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

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                </form>

                {message && (
                    <p className="login-message">
                        {message}
                    </p>
                )}

                <a href="/" className="back-link">
                    ← Back to Homepage
                </a>

            </div>

        </div>
    );
}

export default StudentLogin;
