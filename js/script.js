const API_URL = "https://secureloginbackend.onrender.com";

// ---------------- REGISTER ----------------
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("registerUsername").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;

        if (password.length < 8) {
            return showMessage("registerMessage", "Password must be at least 8 characters");
        }

        try {
            const res = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                showMessage("registerMessage", "Registration successful!", "green");
                setTimeout(() => window.location.href = "index.html", 1500);
            } else {
                showMessage("registerMessage", data.error || "Error occurred");
            }
        } catch (err) {
            showMessage("registerMessage", "Server error");
        }
    });
}

// ---------------- LOGIN ----------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        try {
            const res = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (data.token) {
                localStorage.setItem("token", data.token);
                window.location.href = "dashboard.html";
            } else {
                showMessage("loginMessage", "Invalid credentials");
            }
        } catch (err) {
            showMessage("loginMessage", "Server error");
        }
    });
}

// ---------------- PROTECT DASHBOARD ----------------
if (window.location.pathname.includes("dashboard.html")) {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "index.html";
    }
}

// ---------------- LOGOUT ----------------
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("token");
        window.location.href = "index.html";
    });
}

// ---------------- HELPER ----------------
function showMessage(elementId, message, color = "red") {
    const el = document.getElementById(elementId);
    el.style.color = color;
    el.textContent = message;
}