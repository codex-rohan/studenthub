// Backend server address
const API_URL = "http://localhost:5001";

// Function to check whether the backend is working
export async function checkBackend() {
    try {
        const response = await fetch(API_URL);

        const message = await response.text();

        return message;
    } catch (error) {
        console.error("Backend connection failed:", error);

        return "Unable to connect to backend";
    }
}