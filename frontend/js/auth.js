// ==========================
// Register
// ==========================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (username === "" || email === "" || password === "") {
            alert("All fields are required.");
            return;
        }

        const button = registerForm.querySelector("button");
        button.disabled = true;
        button.innerHTML = "Loading...";

        try {

            const response = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {

                alert("Registration Successful");
                window.location.href = "login.html";

            } else {

                alert(data.detail || "Registration Failed");

            }

        } catch (error) {

            alert("Unable to connect to server.");
            console.log(error);

        } finally {

            button.disabled = false;
            button.innerHTML = "Register";

        }

    });

}


// ==========================
// Login
// ==========================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        if (email === "" || password === "") {
            alert("All fields are required.");
            return;
        }

        const button = loginForm.querySelector("button");
        button.disabled = true;
        button.innerHTML = "Loading...";

        try {

            const response = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem("token", data.access_token);

                alert("Login Successful");

                window.location.href = "index.html";

            } else {

                alert(data.detail || "Invalid Email or Password");

            }

        } catch (error) {

            alert("Unable to connect to server.");
            console.log(error);

        } finally {

            button.disabled = false;
            button.innerHTML = "Login";

        }

    });

}


// ==========================
// Logout
// ==========================

function logout() {

    localStorage.removeItem("token");

    window.location.href = "login.html";

}


// ==========================
// Navbar Login/Logout Toggle
// ==========================

const token = localStorage.getItem("token");

const loginLink = document.getElementById("loginLink");
const logoutLink = document.getElementById("logoutLink");

if (loginLink && logoutLink) {

    if (token) {

        loginLink.style.display = "none";
        logoutLink.style.display = "block";

    } else {

        loginLink.style.display = "block";
        logoutLink.style.display = "none";

    }

}