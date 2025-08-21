const { ipcRenderer, contextBridge } = require("electron");

contextBridge.exposeInMainWorld("myAPI", {
  savePng: (pngDataUrl) => ipcRenderer.send("save-png", pngDataUrl),
});
