// preload.js - міст між вікном і головним процесом Lab6
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  run: (params) => ipcRenderer.send("run", params),
  onStatus: (callback) => ipcRenderer.on("status", (e, text) => callback(text)),
});