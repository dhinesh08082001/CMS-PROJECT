// ================= LOGIN HANDLING =================
(function handleLogin() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return; // Run only on login page

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        const userType = document.getElementById('userType').value;
        const msg = document.getElementById('loginMsg');

        // Dummy credentials (for local testing)
        const adminUser = { username: 'admin', password: 'admin123' };
        const normalUser = { username: 'user', password: 'user123' };

        // Validate credentials
        if (
            (userType === 'admin' && username === adminUser.username && password === adminUser.password) ||
            (userType === 'user' && username === normalUser.username && password === normalUser.password)
        ) {
            msg.style.color = 'green';
            msg.textContent = 'Login successful! Redirecting...';

            // ✅ Save user login info in localStorage
            const loggedInUser = { username, userType };
            localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));

            // ✅ Redirect based on user type
            setTimeout(() => {
                if (userType === 'admin') {
                    window.location.href = 'view-complaints.html';
                } else {
                    window.location.href = 'index.html';
                }
            }, 1500);
        } else {
            msg.style.color = 'red';
            msg.textContent = 'Invalid username or password!';
        }
    });
})();
