
console.log("STEP 1: Server file started");

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

console.log("STEP 2: Packages loaded");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

console.log("STEP 3: Server created");

app.get("/", (req, res) => {
    res.send("Stranger Chat Server is Working!");
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
