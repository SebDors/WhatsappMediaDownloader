# WhatsApp Media Downloader 📥

A simple Command Line Interface (CLI) tool to bulk download images from WhatsApp Web.

## 🚀 Why this project?

This project was born out of a personal need: to download a large number of images received on WhatsApp all at once. Instead of spending 30 minutes clicking on every single image on the desktop or mobile app and then manually transferring them to a PC, this bot automates the process to a specific local folder defined in your configuration.

**This is a 0% AI project**, built purely on logic and the `whatsapp-web.js` API.

## ✨ Features

- **QR Code Authentication**: Secure login by scanning the QR Code directly in your terminal.
- **Session Persistence**: No need to scan the code every time (local session storage).
- **Interactive Interface**: Simple menus to navigate through your conversations.
- **Chat Exploration**: List your latest chats and view recent messages.
- **On-demand Download**: Identifies images in recent messages and automatically downloads them to your chosen directory.

## 🛠️ Installation

1. Clone the repository:

   ```bash
   git clone git@github.com:SebDors/WhatsappMediaDownloader.git
   cd whatsappDownloader
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and configure your paths:

   ```env
   AUTH_PATH="./data_auth"
   DOWNLOAD_PATH="./download"
   ```

## 📂 .env Configuration

- `AUTH_PATH`: Directory where authentication data is stored to maintain your session.
- `DOWNLOAD_PATH`: Destination folder for your downloaded images.

## 🖥️ Usage

Start the bot with the following command:

```bash
node main.js
```

1. Scan the QR Code displayed in the terminal using your phone (WhatsApp > Linked Devices).
2. Once connected, follow the on-screen prompts to select a chat and import messages/images.

## 📦 Main Dependencies

- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) - WhatsApp API wrapper.
- [@clack/prompts](https://github.com/natemoo-re/clack) - Interactive CLI prompts.
- [qrcode-terminal](https://github.com/gtanner/qrcode-terminal) - QR Code display in terminal.
- [dotenv](https://github.com/motdotla/dotenv) - Environment variables management.

---

Project developed for personal productivity.
