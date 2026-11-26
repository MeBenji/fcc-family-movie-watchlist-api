// Prerequisit
const baseUrl = window.location.href;

console.log("Logging in:");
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

// Missing authorization header
console.log("Test - Missing authorization header:");
const { error: missingAuthorizationHeaderMessage } = await fetch(
    baseUrl + "api/watchlist/1",
    {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json());
console.assert(missingAuthorizationHeaderMessage === "No token provided.");

// Missing authorization header2
console.log("Test - Missing authorization header 2:");
const { error: missingAuthorizationHeader2Message } = await fetch(
    baseUrl + "api/watchlist/1",
    {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Let me in!"
        }
    })
    .then(res => res.json());
console.assert(missingAuthorizationHeader2Message === "No token provided.");

// Bad authorization header
console.log("Test - Bad authorization header:");
const { error: badAuthorizationHeaderMessage } = await fetch(
    baseUrl + "api/watchlist/1",
    {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer LetMeIn"
        }
    })
    .then(res => res.json());
console.assert(badAuthorizationHeaderMessage === "Invalid or expired token.");

// Successful authorization header
console.log("Test - Successful authorization header:");
const { watchlist: dadWatchlist } = await fetch(
    baseUrl + "api/watchlist/1",
    {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${dadToken}`
        }
    })
    .then(res => res.json());
console.assert(Boolean(dadWatchlist));
