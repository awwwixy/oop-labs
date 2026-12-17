// main.js - програма Object2
const { app, BrowserWindow } = require("electron");
const path = require("path");
const net = require("net");

const PORT = 50002;

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 600,
    height: 400,
  });
  return win.loadFile(path.join(__dirname, "index.html"));
}

function handleMessage(message) {
  return { ok: true, cmd: message.cmd };
}

function startServer() {
  const server = net.createServer((socket) => {
    let buffer = "";
    socket.on("data", (data) => {
      buffer += data;
      const end = buffer.indexOf("\n");
      if (end === -1) return;
      const message = JSON.parse(buffer.slice(0, end));
      const reply = handleMessage(message);
      socket.end(JSON.stringify(reply) + "\n");
    });
  });
  server.on("error", () => app.quit());
  server.listen(PORT, "127.0.0.1");
}

app.whenReady().then(createWindow).then(startServer);

app.on("window-all-closed", () => app.quit());
