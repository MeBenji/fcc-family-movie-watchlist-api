// Prerequisit
const baseUrl = window.location.href;

console.log("Logging in parent:");
const { token: dadToken } = await fetch(
    baseUrl + "api/auth/login",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "dad_miller",
            password: "parent456"
        })
    })
    .then(res => res.json());

// Create
console.log("Test - Create:");
const { message: createMessage, movie: createMovie } = await fetch(
    baseUrl + "api/watchlist/1/movies",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        },
        body: JSON.stringify({
            title: "A movie about CRUD",
            genre: "Infomercial"
        })
    })
    .then(res => res.json());
console.assert(createMessage === "Added movie");

// Read
console.log("Test - Read:");
const { watchlist: readWatchlist } = await fetch(
    baseUrl + "api/watchlist/1",
    {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        }
    })
    .then(res => res.json());
console.assert(Boolean(readWatchlist));

// Update
console.log("Test - Update:");
const { message: updateMessage, movie: updateMovie } = await fetch(
    `${baseUrl}api/watchlist/1/movies/${createMovie.id}`,
    {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        },
        body: JSON.stringify({
            watched: true
        })
    })
    .then(res => res.json());
console.assert(updateMessage === "Updated movie");

// Delete
console.log("Test - Delete:");
const { message: deleteMessage } = await fetch(
    `${baseUrl}api/watchlist/1/movies/${updateMovie.id}`,
    {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        }
    })
    .then(res => res.json());
console.assert(deleteMessage === "Deleted movie")
