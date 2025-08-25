document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    if(loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('login-error');

    // Basic validation
    if (!email || !password) {
        errorMsg.textContent = 'Please fill in both fields.';
        return;
    }
    
    // --- SIMULATED LOGIN ---
    // In a real app, you would send this to a server.
    // Here, we just pretend any valid-looking email/password is OK.
    if (password.length < 6) {
        errorMsg.textContent = 'Password must be at least 6 characters.';
        return;
    }
    
    // Simulate a successful login
    const user = { email: email };
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    
    // Redirect to homepage after login
    window.location.href = 'index.html';
}
