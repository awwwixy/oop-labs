// main.js - головна програма Lab6
const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("path");
const net = require("net");
const { spawn } = require("child_process");

const OBJECT2 = { port: 50002, folder: "object2" };
const OBJECT3 = { port: 50003, folder: "object3" };

let win;
let quitting = false;

function createWindow() {
  const area = screen.getPrimaryDisplay().workArea;
  win = new BrowserWindow({
    x: area.x,
    y: area.y,
    width: 420,
    height: 300,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.loadFile(path.join(__dirname, "index.html"));
}

function sendMessage(port, message) {
  return new Promise((resolve, reject) => {
    const socket = net.connect(port, "127.0.0.1");
    let buffer = "";
    socket.on("connect", () => socket.write(JSON.stringify(message) + "\n"));
    socket.on("data", (data) => {
      buffer += data;
    });
    socket.on("end", () => resolve(JSON.parse(buffer)));
    socket.on("error", reject);
  });
}

function launch(folder) {
  const child = spawn(process.execPath, [path.join(__dirname, "..", folder)], {
    detached: true,
    stdio: "ignore",
  });
  child.unref();
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendToProgram(program, message) {
  try {
    return await sendMessage(program.port, message);
  } catch {
    launch(program.folder);
  }
  for (let i = 0; i < 50; i++) {
    await wait(200);
    try {
      return await sendMessage(program.port, message);
    } catch {}
  }
  throw new Error(`Не вдалося з'єднатися з ${program.folder}`);
}

ipcMain.on("run", async (e, params) => {
  const lines = [];
  const status = (text) => {
    lines.push(text);
    win.webContents.send("status", lines.join("\n"));
  };
  try {
    status("Object2: створення вектора...");
    await sendToProgram(OBJECT2, {
      cmd: "generate",
      n: params.n,
      min: params.min,
      max: params.max,
    });
    status("Object2: вектор записано в буфер обміну");
    status("Object3: побудова графіка...");
    const reply = await sendToProgram(OBJECT3, { cmd: "draw" });
    status(`Object3: графік побудовано, n = ${reply.n}`);
    status("Готово. Можна виконати ще раз.");
  } catch (err) {
    status(err.message);
  }
  await wait(500);
  app.focus({ steal: true });
  win.focus();
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => app.quit());

app.on("before-quit", (e) => {
  if (quitting) return;
  e.preventDefault();
  quitting = true;
  Promise.allSettled([
    sendMessage(OBJECT2.port, { cmd: "exit" }),
    sendMessage(OBJECT3.port, { cmd: "exit" }),
  ]).then(() => app.quit());
});
