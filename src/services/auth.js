const API_URL = "http://localhost:5001/api/auth";

export async function loginUser(login_id, password, portal) {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ login_id, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    // Check that the account belongs to the selected portal
    if (portal === "student" && data.user.role !== "STUDENT") {
        throw new Error("This account is not a student account.");
    }

    if (
        portal === "staff" &&
        !["ADMIN", "FACULTY", "WARDEN"].includes(data.user.role)
    ) {
        throw new Error("This account is not a staff account.");
    }

    return data;
}