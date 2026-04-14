const { Client } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const fs = require("fs");

const client = new Client();

// QR CODE
client.on("qr", qr => {
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    console.log("🤖 Bot online!");
});

// Palavras proibidas
const proibidas = ["burro", "idiota", "estupido"];

// =======================
// 🚫 PROIBIR LINKS + OFENSAS + CHAT
// =======================
client.on("message", async message => {
    const msg = message.body.toLowerCase();

    // 🚫 Links proibidos
    if (msg.includes("http") || msg.includes(".com")) {
        try {
            await message.delete(true);
            return message.reply("🚫 Links não são permitidos!");
        } catch {}
    }

    // 🚫 Palavras ofensivas
    if (proibidas.some(p => msg.includes(p))) {
        try {
            await message.delete(true);
            return message.reply("⚠️ Evite palavras ofensivas!");
        } catch {}
    }

    // 👋 Conversa simples
    if (msg === "oi") {
        return message.reply("Olá 👋 tudo bem?");
    }

    if (msg.includes("triste")) {
        return message.reply("💙 Não desista! Dias melhores virão.");
    }

    // 💡 Tema de debate
    if (msg === ".tema") {
        const temas = [
            "Tecnologia vs futuro",
            "Dinheiro traz felicidade?",
            "Redes sociais ajudam ou atrapalham?",
            "Educação em Angola"
        ];
        const tema = temas[Math.floor(Math.random() * temas.length)];
        return message.reply("🧠 Tema: " + tema);
    }

    // 📅 Data
    if (msg === ".data") {
        return message.reply("📅 " + new Date().toLocaleString());
    }

    // 📋 Menu
    if (msg === ".menu") {
        return message.reply(`
🤖 COMANDOS:
.menu
.data
.tema
.online
        `);
    }

    // 👥 Online (simulado)
    if (msg === ".online") {
        return message.reply("👥 Membros ativos no grupo agora!");
    }
});

// =======================
// 👋 BOAS VINDAS NO GRUPO
// =======================
client.on("group_join", async notification => {
    const contact = await notification.getContact();

    client.sendMessage(notification.chatId,
        `🎉 Seja bem-vindo ${contact.pushname} ao grupo Aida Laura!`
    );
});

// =======================
// 🚪 SAÍDA OU REMOÇÃO
// =======================
client.on("group_leave", async notification => {
    const contact = await notification.getContact();

    client.sendMessage(notification.chatId,
        `⚠️ ${contact.pushname} saiu ou foi removido do grupo.`
    );
});

// =======================
// 👑 BOAS VINDAS AO CRIADOR (simples)
// =======================
client.on("group_join", async notification => {
    const chat = await notification.getChat();
    const contact = await notification.getContact();

    if (notification.author) {
        client.sendMessage(notification.chatId,
            `👑 Bem-vindo Criador ${contact.pushname}!`
        );
    }
});

// START
client.initialize();