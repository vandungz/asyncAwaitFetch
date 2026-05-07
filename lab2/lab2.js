const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=10";

const btn = document.getElementById('load-btn');
const list = document.getElementById('post-list');

async function fetchJSON(URL) {
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    return response.json();
}

btn.addEventListener('click', async () => {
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
    }
})