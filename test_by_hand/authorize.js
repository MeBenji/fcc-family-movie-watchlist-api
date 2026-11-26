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
console.log("Logging in child:");
const { token: jakeToken } = await fetch(
    baseUrl + "api/auth/login",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "jake_miller",
            password: "child123"
        })
    })
    .then(res => res.json());

// Child target other
console.log("Test - Child target other:");
const { error: childTargetOtherMessage } = await fetch(
    baseUrl + "api/watchlist/1/movies",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${jakeToken}`
        },
        body: JSON.stringify({
            title: "Jake's fun movie",
            genre: "Animation"
        })
    })
    .then(res => res.json());
console.assert(childTargetOtherMessage === "Access denied");

// Child target self
console.log("Test - Child target self:");
const { message: childTargetSelfMessage, movie: childTargetSelfMovie } = await fetch(
    baseUrl + "api/watchlist/3/movies",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${jakeToken}`
        },
        body: JSON.stringify({
            title: "Jake's fun movie",
            genre: "Animation"
        })
    })
    .then(res => res.json());
console.log(childTargetSelfMessage);

// Parent target other
console.log("Test - Parent target other:");
const { message: parentTargetOtherMessage, movie: parentTargetOtherMovie } = await fetch(
    baseUrl + "api/watchlist/3/movies",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        },
        body: JSON.stringify({
            title: "Dad's serious movie",
            genre: "Horror"
        })
    })
    .then(res => res.json());
console.log(parentTargetOtherMessage);

// Parent target self
console.log("Test - Parent target self:");
const { message: parentTargetSelfMessage, movie: parentTargetSelfMovie } = await fetch(
    baseUrl + "api/watchlist/1/movies",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        },
        body: JSON.stringify({
            title: "Dad's serious movie",
            genre: "Horror"
        })
    })
    .then(res => res.json());
console.log(parentTargetSelfMessage);

// Cleanup
console.log("Cleanup - Child target other:");
await fetch(
    baseUrl + "api/watchlist/1/movies/4",
    {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${jakeToken}`
        }
    })
    .then(res => res.json());
console.log("Cleanup - Child target self:");
await fetch(
    `${baseUrl}api/watchlist/3/movies/${childTargetSelfMovie.id}`,
    {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${jakeToken}`
        }
    })
    .then(res => res.json());
console.log("Cleanup - Parent target other:");
await fetch(
    `${baseUrl}api/watchlist/3/movies/${parentTargetOtherMovie.id}`,
    {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        }
    })
    .then(res => res.json());
console.log("Cleanup - Parent target self:");
await fetch(
    `${baseUrl}api/watchlist/1/movies/${parentTargetSelfMovie.id}`,
    {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        }
    })
    .then(res => res.json());