function sendMessage() {
    const input = document.getElementById("userInput");
    const chatbox = document.getElementById("chatbox");

    const userText = input.value.trim();
    if (userText === "") return;

    // Pesan user
    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.innerText = userText;
    chatbox.appendChild(userMessage);

    input.value = "";
    chatbox.scrollTop = chatbox.scrollHeight;

    // Balasan bot
    setTimeout(() => {
        const botMessage = document.createElement("div");
        botMessage.className = "bot-message";
        botMessage.innerText = getBotReply(userText);
        chatbox.appendChild(botMessage);
        chatbox.scrollTop = chatbox.scrollHeight;
    }, 500);
}

function getBotReply(message) {
    message = message.toLowerCase();

    if (message.includes("halo") || message.includes("hai")) {
        return "Halo! 👋 Senang bertemu dengan Anda.";
    } else if (message.includes("jasa")) {
        return "Saya menyediakan jasa chatbot untuk UMKM, WhatsApp, dan Website.";
    } else if (message.includes("harga")) {
        return "Harga chatbot mulai dari 500 ribu tergantung fitur.";
    } else if (message.includes("kontak")) {
        return "Silakan hubungi WhatsApp: 08xxxxxxxxxx";
    } else {
        return "Maaf, saya belum mengerti. Bisa dijelaskan lebih detail?";
    }
}