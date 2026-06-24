document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Minimal client verification logic for testing
    if (email && password.length >= 6) {
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userEmail', email);
        window.location.href = 'Home.html';
    } else {
        alert('Please enter a valid email and password (min 6 characters).');
    }
});