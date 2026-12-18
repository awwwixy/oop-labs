// main.js - програма Object3
const { app, BrowserWindow, clipboard } = require("electron");
const path = require("path");

const net = require("net");

const PORT = 50003;

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 600,
    height: 400,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  return win.loadFile(path.join(__dirname, "index.html"));
}

async function readVector() {
  const text = String(await clipboard.readText()).trim();
  if (text === "") return [];
  return text.split("\n").map(Number);
}

async function handleMessage(message) {
  if (message.cmd === "draw") {
    const values = await readVector();
    win.webContents.send("draw", values);
    return { ok: true, n: values.length };
  }
  return { ok: false };
}

function startServer() {
  const server = net.createServer((socket) => {
    let buffer = "";
    socket.on("data", (data) => {
      buffer += data;
      const end = buffer.indexOf("\n");
      if (end === -1) return;
      const message = JSON.parse(buffer.slice(0, end));
      handleMessage(message).then((reply) => {
        socket.end(JSON.stringify(reply) + "\n");
      });
    });
  });
  server.on("error", () => app.quit());
  server.listen(PORT, "127.0.0.1");
}

app.whenReady().then(createWindow).then(startServer);

app.on("window-all-closed", () => app.quit());
