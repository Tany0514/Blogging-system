document.addEventListener('DOMContentLoaded', async () => {
    // 1. Guard check for protected view
    if (sessionStorage.getItem('isLoggedIn') !== 'true') {
        window.location.href = 'Login.html';
        return;
    }

    // Handle logout button action
    document.getElementById('logout-btn').addEventListener('click', () => {
        sessionStorage.clear();
        window.location.href = 'Login.html';
    });

    const container = document.getElementById('posts-container');
    let dynamicHTML = '';

    // 2. Fetch local storage saved array entries
    const localPosts = JSON.parse(localStorage.getItem('localPosts')) || [];
    if (localPosts.length > 0) {
        dynamicHTML += '<h3>Your Local Posts (Saved in Browser)</h3>';
        dynamicHTML += localPosts.map(post => `
            <article class="blog-post" style="border-left-color: #4caf50;">
                <h3>${post.title} <span style="font-size:0.7rem; color:green;">(Local)</span></h3>
                <p>${post.content}</p>
                <small>Created locally on: ${new Date(post.createdAt).toLocaleDateString()}</small>
            </article>
        `).join('');
    }

    // 3. Fetch MongoDB Cloud entries via our Node Express server endpoints
    try {
        const response = await fetch('/api/posts');
        const dbPosts = await response.json();

        if (dbPosts.length > 0) {
            dynamicHTML += '<h3>Cloud Database Posts</h3>';
            dynamicHTML += dbPosts.map(post => `
                <article class="blog-post">
                    <h3>${post.title}</h3>
                    <p>${post.content}</p>
                    <small>Published: ${new Date(post.createdAt).toLocaleDateString()}</small>
                </article>
            `).join('');
        }
    } catch (err) {
        console.warn('Could not connect to live database server, running offline mode.');
    }

    if (!dynamicHTML) {
        container.innerHTML = '<p>No content feeds located yet. Start writing ideas!</p>';
    } else {
        container.innerHTML = dynamicHTML;
    }
});