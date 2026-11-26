# FCC Family Movie Watchlist API
A family movie watchlist API.

## Installation
Clone the repository
```bash
git clone https://github.com/MeBenji/fcc-family-movie-watchlist-api
```

Install dependencies
```bash
cd fcc-family-movie-watchlist-api/
npm i
```

## Usage
### Start server
```bash
npm start
```

### Interact w/ server
1. Open a browser window and navigate to http://localhost:3000
2. Open devTools (F12) to query the API through the console
3. Use the console to query the auth API and the watchlist API via fetch commands.
    - POST /api/auth/login
    - GET /api/watchlist/:userId
    - POST /api/watchlist/:userId/movies
    - PUT /api/watchlist/:userId/movies/:movieId
    - DELETE /api/watchlist/:userId/movies/:movieId

User information can be found in [users.json](data/users.json).

**Complete CRUD operations example:**
```JavaScript
// Prerequisit
const baseUrl = window.location.href;
let targetUserId = 1;

// Login
const { token: token } = await fetch(
    baseUrl + "api/auth/login",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            // Adjust user information
            username: "dad_miller",
            password: "parent456"
        })
    })
    .then(res => res.json());
if (token) { console.log("Login successful"); }

// Create
const { message: createMessage, movie: createMovie } = await fetch(
    `${baseUrl}api/watchlist/${targetUserId}/movies`,
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            title: "A movie about CRUD",
            genre: "Infomercial"
        })
    })
    .then(res => res.json());
console.log(createMessage);

// Read
const { watchlist: readWatchlist } = await fetch(
    `${baseUrl}api/watchlist/${targetUserId}`,
    {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })
    .then(res => res.json());
console.log(readWatchlist);

// Update
const { message: updateMessage, movie: updateMovie } = await fetch(
    `${baseUrl}api/watchlist/${targetUserId}/movies/${createMovie.id}`,
    {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
            watched: true
        })
    })
    .then(res => res.json());
console.log(updateMessage);

// Delete
const { message: deleteMessage } = await fetch(
    `${baseUrl}api/watchlist/${targetUserId}/movies/${updateMovie.id}`,
    {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })
    .then(res => res.json());
console.log(deleteMessage);
```

## License
This package is licensed under the MIT License - see [LICENSE](LICENSE) file for details.