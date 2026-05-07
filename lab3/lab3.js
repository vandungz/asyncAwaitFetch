const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=10";z
// error: const API_URL = "https://jsonplaceholder.typicode.com/WRONG_ENDPOINT";

const btn = document.getElementById('load-btn');
const list = document.getElementById('post-list');
const loadingMsg = document.getElementById('loading-msg');
const errorMsg = document.getElementById('error-msg');

// --> Toggle UI <--
function showLoading() {
    loadingMsg.classList.add('visible');
    errorMsg.classList.remove('visible');
    errorMsg.textContent = '';
    btn.disabled = true;
    btn.classList.add('loading');
}

function hideLoading() {
    loadingMsg.classList.remove('visible');
    btn.disabled = false;
    btn.classList.remove('loading');
}

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.add('visible');
}

async function fetchJSON(URL) {
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    return response.json();
}

btn.addEventListener('click', async () => {
    showLoading();

    try {
        const data = await fetchJSON(API_URL);
        list.innerHTML = '';

        data.forEach((post, index) => {
            const li = document.createElement('li');
            li.textContent = `Title ${index + 1}: ${post.title}`;

            list.appendChild(li)
        });
    } catch (error) {
        console.error(error);
        showError('Something went wrong. Please try again later.')
    } finally {
        hideLoading();
    }
})