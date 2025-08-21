const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const fs = require("fs");

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 600,
    height: 400,
    title: "マイアプリ",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      enableRemoteModule: false,
      nodeIntegration: false, // セキュリティ向上のためにfalse
    },
  });

  mainWindow.loadFile("index.html");
};

ipcMain.on("save-png", async (event, pngDataUrl) => {
  const { filePath } = await dialog.showSaveDialog({
    title: "画像を保存",
    defaultPath: "output/output.png",
    filters: [{ name: "PNG Image", extensions: ["png"] }],
  });

  if (!filePath) return;

  const base64Data = pngDataUrl.replace(/^data:image\/png;base64,/, "");
  const buffer = Buffer.from(base64Data, "base64");

  fs.writeFile(filePath, buffer, (err) => {
    if (err) {
      console.error("保存エラー:", err);
    } else {
      console.log("画像を保存しました:", filePath);
    }
  });
});

app.once("ready", () => {
  createWindow();
});

app.once("window-all-closed", () => app.quit());
