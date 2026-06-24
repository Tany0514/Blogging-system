// Auth verification check route block
if (sessionStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'Login.html';
}

// Option A: Save post to browser local storage array structure
document.getElementById('save-local-btn').addEventListener('click', () => {
    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;

    if (!title || !content) {
        alert('Please fill out both fields before saving.');
        return;
    }

    const newLocalPost = { title, content, createdAt: new Date() };
    const currentLocals = JSON.parse(localStorage.getItem('localPosts')) || [];
    currentLocals.push(newLocalPost);
    
    localStorage.setItem('localPosts', JSON.stringify(currentLocals));
    alert('Draft stored safely on your machine storage cache browser block!');
    window.location.href = 'Home.html';
});

// Option B: Post request to active running Mongo Node Server instance
document.getElementById('post-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;

    try {
        const response = await fetch('/api/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, content })
        });

        if (response.ok) {
            alert('Published securely to your live MongoDB Cloud database system!');
            window.location.href = 'Home.html';
        } else {
            alert('Server storage processing rejected handling.');
        }
    } catch (err) {
        alert('Server communication offline, saving draft data failure runtime.');
    }
});