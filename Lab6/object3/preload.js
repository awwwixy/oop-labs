// preload.js - міст між вікном і головним процесом Object3
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  onDraw: (callback) => ipcRenderer.on("draw", (e, values) => callback(values)),
});