// preload.js - міст між вікном і головним процесом Object2
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  onShow: (callback) => ipcRenderer.on("show", (e, values) => callback(values)),
});