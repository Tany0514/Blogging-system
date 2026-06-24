document.addEventListener('DOMContentLoaded', async () => {
    if (sessionStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'Login.html';
        return;
    }

    // Set up logout link
    document.getElementById('profile-logout-btn').addEventListener('click', () => {
        sessionStorage.clear();
        window.location.href = 'Login.html';
    });

    const userEmail = sessionStorage.getItem('userEmail');
    
    // Fill local post count metric from localStorage array
    const posts = JSON.parse(localStorage.getItem('localPosts')) || [];
    document.getElementById('local-count-num').textContent = posts.length;

    // Display session information instantly while connecting to the backend profile route
    document.getElementById('profile-email').textContent = userEmail;
    document.getElementById('profile-username').textContent = userEmail.split('@')[0].toUpperCase();
    document.getElementById('profile-bio').textContent = "Blogger & Content Creator";
    document.getElementById('profile-joined').textContent = new Date().toLocaleDateString();
});