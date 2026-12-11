function attachEvents() {
    const BASE_URL = 'http://localhost:3030/jsonstore/blog';

    const loadPostsBtn = document.getElementById('btnLoadPosts');
    const viewPostBtn = document.getElementById('btnViewPost');
    const selectEl = document.getElementById('posts');
    const titleEl = document.getElementById('post-title');
    const bodyEl = document.getElementById('post-body');
    const commentsEl = document.getElementById('post-comments');

    loadPostsBtn.addEventListener('click', loadPosts);
    viewPostBtn.addEventListener('click', viewPost);

    async function getJson(path) {
        const response = await fetch(`${BASE_URL}/${path}`);
        if (!response.ok) {
            throw new Error(`Request to /${path} failed: ${response.status}`);
        }
        return response.json();
    }

    async function loadPosts() {
        try {
            const posts = await getJson('posts');

            selectEl.innerHTML = '';
            for (const [id, post] of Object.entries(posts)) {
                const option = document.createElement('option');
                option.value = id;
                option.textContent = post.title;
                selectEl.appendChild(option);
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function viewPost() {
        const selectedId = selectEl.value;
        if (!selectedId) return;

        try {
            const [posts, comments] = await Promise.all([
                getJson('posts'),
                getJson('comments')
            ]);

            const post = posts[selectedId];
            titleEl.textContent = post.title;
            bodyEl.textContent = post.body;

            commentsEl.innerHTML = '';
            Object.values(comments)
                .filter(comment => comment.postId === selectedId)
                .forEach(comment => {
                    const li = document.createElement('li');
                    li.textContent = comment.text;
                    commentsEl.appendChild(li);
                });
        } catch (err) {
            console.error(err);
        }
    }
}

attachEvents();