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
      const numberOfChats = await getNumber("chats");
      const senders = await fetchLatestChats(numberOfChats);
      const { senderId, senderName } = await chooseSender(senders);
      if (senderId !== undefined) {
        const numberOfMessages = await getNumber("messages");
        const messages = await fetchMessagesFromChatId(
          senderId,
          numberOfMessages,
        );
        console.log(
          "Here are the " +
            numberOfMessages +
            " latest messages from " +
            senderName +
            ":" +
            "\n",
        );
        messages.forEach((message) => {
          console.log(message.body);
        });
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
    const senderName = senders.find((s) => s[1] === senderId)[0];
    return { senderId, senderName };
  }
}

async function getNumber(typeRequested) {
  const textRequest = "How many " + typeRequested + " do you want to import ?";
  const numberOfChats = await text({
    message: textRequest,
    placeholder: "Enter a number",
    validate(value) {
      if (value.length === 0) return `Value is required!`;
    },
  });
  return numberOfChats;
}

export default mainCLI;
