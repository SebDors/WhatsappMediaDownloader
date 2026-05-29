import "dotenv/config";
import pkg from "whatsapp-web.js";
const { Client, LocalAuth } = pkg;
import qrcode from "qrcode-terminal";
import fs from "fs";
import mainCLI from "./cli.js";

// Create a new client instance
const client = new Client({
  authStrategy: new LocalAuth({
    dataPath: process.env.AUTH_PATH,
  }),
});

// When the client is ready, run this code (only once)
client.once("ready", async () => {
  console.clear();
  console.log("Client is ready!");
  mainCLI();
});

// When the client received QR-Code
client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
});

// Start your client
client.initialize();

// Listening to all incoming messages
// client.on("message_create", async (msg) => {
//   if (msg.hasMedia) {
//     const media = await msg.downloadMedia();
//     if (media.data !== undefined) {
//       fs.writeFile(
//         process.env.DOWNLOAD_PATH +
//           "/" +
//           formatedTimestamp() +
//           "." +
//           media.mimetype.split("/")[1],
//         media.data,
//         "base64",
//         function (err) {
//           if (err) {
//             console.log(err);
//           }
//         },
//       );
//       console.log("Media downloaded");
//     }
//   }
// });

const formatedTimestamp = () => {
  const d = new Date();
  const date = d.toISOString().split("T")[0];
  const time = d.toTimeString().split(" ")[0].replace(/:/g, "-");
  const ms = d.getMilliseconds().toString().padStart(3, "0");
  return `${date}-${time}-${ms}`;
};

export default client;
