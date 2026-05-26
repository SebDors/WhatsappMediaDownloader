require("dotenv").config();
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const fs = require("fs");

// Create a new client instance
const client = new Client({
  authStrategy: new LocalAuth({
    dataPath: process.env.AUTH_PATH,
  }),
});

// When the client is ready, run this code (only once)
client.once("ready", () => {
  console.log("Client is ready!");
});

// When the client received QR-Code
client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
});

// Start your client
client.initialize();

// Listening to all incoming messages
client.on("message_create", async (msg) => {
  if (msg.hasMedia) {
    const media = await msg.downloadMedia();
    if (media.data !== undefined) {
      fs.writeFile(
        process.env.DOWNLOAD_PATH +
          formatedTimestamp() +
          "." +
          media.mimetype.split("/")[1],
        media.data,
        "base64",
        function (err) {
          if (err) {
            console.log(err);
          }
        },
      );
      console.log("Media downloaded");
    }
  }
});

const formatedTimestamp = () => {
  const d = new Date();
  const date = d.toISOString().split("T")[0];
  const time = d.toTimeString().split(" ")[0].replace(/:/g, "-");
  const ms = d.getMilliseconds().toString().padStart(3, "0");
  return `${date}-${time}-${ms}`;
};
