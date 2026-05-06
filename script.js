const API = "https://auth-backend-6wv6.onrender.com";

// SWITCH UI
function showLogin() {
    document.getElementById("registerBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("msg").innerText = "";
}

function showRegister() {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registerBox").style.display = "block";
    document.getElementById("msg").innerText = "";
}

// REGISTER
// REGISTER
async function register() {
    const username = document.getElementById("regUser").value;
    const password = document.getElementById("regPass").value;

    const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const text = await res.text();  // 👈 FIRST GET TEXT
    console.log("RAW RESPONSE:", text);

    let data;
    try {
        data = JSON.parse(text);   // 👈 SAFE PARSE
    } catch (err) {
        document.getElementById("msg").innerText = "Server error (not JSON)";
        return;
    }

    document.getElementById("msg").innerText = data.message;
}
// LOGIN
async function login() {
    const username = document.getElementById("logUser").value;
    const password = document.getElementById("logPass").value;

    const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!data.success) {
        document.getElementById("msg").style.color = "red";
        document.getElementById("msg").innerText = data.message;
    } else {
        document.getElementById("msg").style.color = "green";
        document.getElementById("msg").innerText = data.message;

        console.log("TOKEN:", data.token);
    }
}
