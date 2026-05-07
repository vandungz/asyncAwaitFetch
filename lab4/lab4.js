const USER_URL = "https://jsonplaceholder.typicode.com/users/1";
const TODOS_URL = "https://jsonplaceholder.typicode.com/users/1/todos";

async function fetchJSON(URL) {
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    return response.json();
}

async function getUsers() {
    try {
        const [user, todos] = await Promise.all([
            fetchJSON(USER_URL),
            fetchJSON(TODOS_URL)
        ])

        console.log(`User ${user.name} has ${todos.length} tasks in their to-do list.`);
    } catch (error) {
        console.error(error);
    }
}

getUsers();