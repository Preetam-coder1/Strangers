
const socket = io();

const chatMessages = document.getElementById("chatMessages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const nextBtn = document.getElementById("nextBtn");
const status = document.getElementById("status");
const statusText = document.getElementById("statusText");

let connected = false;

// Waiting for stranger
socket.on("waiting", () => {
    connected = false;
    status.textContent = "Searching...";
    statusText.textContent = "Looking for a stranger...";
    messageInput.disabled = true;
});

// Successfully matched
socket.on("matched", () => {
    connected = true;
    status.textContent = "Connected";
    statusText.textContent =
        "You are now chatting with a stranger. Say hi!";

    messageInput.disabled = false;
    messageInput.focus();
});

// Show messages
function addMessage(message, sender) {
    const div = document.createElement("div");

    div.classList.add("message", sender);
    div.textContent = message;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message
function sendMessage() {
    const message = messageInput.value.trim();

    if (!message || !connected) return;

    socket.emit("send_message", message);

    addMessage(message, "me");

    messageInput.value = "";
}

// Receive stranger's message
socket.on("receive_message", (message) => {
    addMessage(message, "stranger");
});

// Send button
sendBtn.addEventListener("click", sendMessage);

// Enter key
messageInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

// Next stranger
nextBtn.addEventListener("click", () => {
    chatMessages.innerHTML = "";
    connected = false;

    socket.emit("next");
});

// Stranger disconnected
socket.on("partner_left", () => {
    connected = false;

    status.textContent = "Disconnected";
    statusText.textContent =
        "Stranger left the chat. Press Next to find another person.";

    messageInput.disabled = true;
});

// Online counter
socket.on("online_count", (count) => {
    document.getElementById("onlineCount").textContent =
        count.toLocaleString();
});
