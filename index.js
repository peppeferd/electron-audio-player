const { app, BrowserWindow, dialog, ipcMain } = require('electron')
const path = require('path')
const createWindow = () => {
  const win = new BrowserWindow({
    width: 600,
    height: 280,
    webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
    }
  })

  win.loadFile('index.html')

  win.setMenuBarVisibility(false)

  // Handle file open dialog request from renderer
  ipcMain.handle('dialog:openFile', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog(win, {
      filters: [{ name: 'Audio Files', extensions: ['mp3'] }],
      properties: ['openFile']
    });
    if (canceled) {
      return null;
    } else {
      return filePaths[0];
    }
  })
}
app.whenReady().then(() => {
  createWindow()
})