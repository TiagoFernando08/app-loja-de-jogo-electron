const { app, BrowserWindow } = require("electron");

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 720,
        autoHideMenuBar: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false, // para que require('electron') funcione no index.html se for necessario
        },
    });

    win.loadFile("index.html");
}

app.whenReady().then(createWindow);