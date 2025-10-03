const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1080,
    height: 750,
    resizable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
    backgroundColor: "#f7f7f7",
    title: "Cat Runner",
  });

  mainWindow.loadFile("index.html");

  // Ouvrir les DevTools en mode développement
  if (process.argv.includes("--dev")) {
    mainWindow.webContents.openDevTools();
  }

  // Supprimer le menu par défaut
  mainWindow.setMenu(null);
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", function () {
  if (process.platform !== "darwin") app.quit();
});
