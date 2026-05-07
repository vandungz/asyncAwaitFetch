const API_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchJSON(URL) {
    const response = await fetch(URL);
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    return response.json();
}

async function getUsers() {
    try {
        const data = await fetchJSON(API_URL);
        
        const output = data
        .map(({ name, email }) => `Name: ${name}, Email: ${email}`)
        .join("\n");

        console.log(output);
    } catch (error) {
        console.error(error);
    }
}

getUsers();