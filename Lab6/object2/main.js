// main.js - програма Object2
const { app, BrowserWindow, clipboard, screen } = require("electron");
const path = require("path");
const net = require("net");

const PORT = 50002;

let win;

function createWindow() {
  const area = screen.getPrimaryDisplay().workArea;
  const half = Math.floor(area.width / 2);
  win = new BrowserWindow({
    x: area.x,
    y: area.y + 320,
    width: half,
    height: area.height - 320,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.once("ready-to-show", () => win.showInactive());
  return win.loadFile(path.join(__dirname, "index.html"));
}

function createVector(n, min, max) {
  const values = [];
  for (let i = 0; i < n; i++) {
    values.push(min + Math.random() * (max - min));
  }
  return values;
}

function handleMessage(message) {
  if (message.cmd === "generate") {
    const values = createVector(message.n, message.min, message.max);
    win.webContents.send("show", values);
    clipboard.writeText(values.join("\n"));
    return { ok: true };
  }
  if (message.cmd === "exit") {
    setTimeout(() => app.quit(), 100);
    return { ok: true };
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
      const reply = handleMessage(message);
      socket.end(JSON.stringify(reply) + "\n");
    });
  });
  server.on("error", () => app.quit());
  server.listen(PORT, "127.0.0.1");
}

app.whenReady().then(createWindow).then(startServer);

app.on("window-all-closed", () => app.quit());
