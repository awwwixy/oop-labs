// main.js - головна програма Lab6
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 420,
    height: 300,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.loadFile(path.join(__dirname, "index.html"));
}

ipcMain.on("run", (e, params) => {
  win.webContents.send(
    "status",
    `Lab6 отримала: n = ${params.n}, Min = ${params.min}, Max = ${params.max}`,
  );
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => app.quit());
