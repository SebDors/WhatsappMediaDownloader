import client from "./main.js";

async function fetchLatestChats(n) {
  let chatNames = [];
  const chats = await client.getChats();
  chats.slice(0, n).forEach((chat) => {
    chatNames.push([chat.name, chat.id._serialized]);
  });
  return chatNames;
}

async function fetchMessagesFromChatId(chatId, numberoF) {
  const chat = await client.getChatById(chatId);
  const messages = await chat.fetchMessages({ limit: 3 });
  messages.forEach((message) => {
    console.log(message.body);
  });
  return undefined;
}

export { fetchLatestChats, fetchMessagesFromChatId };
