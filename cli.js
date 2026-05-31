import { intro, outro, text, select, isCancel, cancel } from "@clack/prompts";
import { fetchLatestChats, fetchMessagesFromChatId } from "./functionsAPI.js";

async function mainCLI() {
  intro(`Hi! Welcome to the Whatsapp media downloader.`);

  const choice = await select({
    message: "What do you want to do?",
    options: [
      { value: "importChats", label: "Import chats" },
      { value: "Exit", label: "Exit" },
    ],
  });

  switch (choice) {
    case "importChats":
      const numberOfChats = await getNumberOfChats();
      const senders = await fetchLatestChats(numberOfChats);
      const sender = await chooseSender(senders);
      if (sender !== undefined) {
        const messages = await fetchMessagesFromChatId(sender);
      }
      break;
    case "Exit":
      outro(`Good bye and thanks for using!`);
      process.exit(0);
      break;
    default:
      break;
  }

  if (isCancel(choice)) {
    cancel("Cancellation. Good bye and thanks for using!");
    process.exit(0);
  }
}
async function chooseSender(senders) {
  const formatedSenders = [];
  senders.forEach((s) => {
    formatedSenders.push({ value: s[1], label: s[0] });
  });
  formatedSenders.push({ value: "goBack", label: "Go back" });
  const senderId = await select({
    message: "By who do you want to import messages ?",
    options: formatedSenders,
  });
  if (isCancel(senderId)) {
    cancel("Cancellation. Good bye and thanks for using!");
    process.exit(0);
  } else if (senderId === "goBack") {
    mainCLI();
    return undefined;
  } else {
    return senderId;
  }
}

async function getNumberOfChats() {
  const numberOfChats = await text({
    message: "How many chats do you want to import ?",
    placeholder: "Enter a number",
    validate(value) {
      if (value.length === 0) return `Value is required!`;
    },
  });
  return numberOfChats;
}

export default mainCLI;
