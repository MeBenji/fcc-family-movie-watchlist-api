// Prerequisit
const baseUrl = window.location.href;

// Missing username
console.log("Test - Missing username:");
const { message: missingUsernameMessage } = await fetch(
    baseUrl + "api/auth/login",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            password: "parent456"
        })
    })
    .then(res => res.json());
console.assert(missingUsernameMessage === "Username and password are required");

// Missing password
console.log("Test - Missing password:");
const { message: missingPasswordMessage } = await fetch(
    baseUrl + "api/auth/login",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "dad_miller"
        })
    })
    .then(res => res.json());
console.assert(missingPasswordMessage === "Username and password are required");

// Bad username
console.log("Test - Bad username:");
const { message: badUsernameMessage } = await fetch(
    baseUrl + "api/auth/login",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "not_dad_miller",
            password: "parent456"
        })
    })
    .then(res => res.json());
console.assert(badUsernameMessage === "Invalid credentials");

// Bad password
console.log("Test - Bad password:");
const { message: badPasswordMessage } = await fetch(
    baseUrl + "api/auth/login",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "dad_miller",
            password: "not_parent456"
        })
    })
    .then(res => res.json());
console.assert(badPasswordMessage === "Invalid credentials");

// Successful login
console.log("Test - Successful login:");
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
console.assert(Boolean(dadToken));