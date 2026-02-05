async function sendMessage() {
const input = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");


const message = input.value;
if (!message) return;


chatBox.innerHTML += `<p><b>You:</b> ${message}</p>`;
input.value = "";


const response = await fetch("/chat", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ message })
});


const data = await response.json();
chatBox.innerHTML += `<p><b>Bot:</b> ${data.reply}</p>`;
chatBox.scrollTop = chatBox.scrollHeight;
}