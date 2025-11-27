document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logoutBtn');  // ⬅ ADD

    // ---------- LOGIN LOCAL ----------
    if (loginForm) {
        loginForm.addEventListener('submit', e => {
            e.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            const savedUser = JSON.parse(localStorage.getItem("user"));

            if (!savedUser) {
                document.getElementById('message').textContent =
                    "No existe un usuario registrado. Regístrate primero.";
                return;
            }

            if (savedUser.username === username && savedUser.password === password) {
                localStorage.setItem("logged", "true");
                window.location.href = "dashboard.html";
            } else {
                document.getElementById('message').textContent =
                    "Usuario o contraseña incorrectos.";
            }
        });
    }

    // ---------- REGISTRO LOCAL ----------
    if (registerForm) {
        registerForm.addEventListener('submit', e => {
            e.preventDefault();

            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            const savedUser = localStorage.getItem("user");

            if (savedUser) {
                document.getElementById('message').textContent =
                    "Ya existe un usuario registrado. Inicia sesión.";
                return;
            }

            localStorage.setItem("user", JSON.stringify({ username, password }));
            localStorage.setItem("logged", "true");

            document.getElementById('message').textContent =
                "Registro exitoso. Redirigiendo...";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);
        });
    }

    // ---------- LOGOUT LOCAL ----------
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem("logged");
            window.location.href = "index.html";  // ⬅ redirigir al login
        });
    }
});
