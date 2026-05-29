import client from "./main.js";

async function fetchLatestChatsNames(n) {
  let chatNames = [];
  const chats = await client.getChats();
  chats.slice(0, n).forEach((chat) => {
    chatNames.push([chat.name, chat.id.user]);
  });
  return chatNames;
}

export default fetchLatestChatsNames;
