const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let steamClient = null;
try {
  const steamworks = require('steamworks.js');
  // Replace 480 (Spacewar test appId) with your real Steam AppID before release
  const appId = parseInt(process.env.STEAM_APP_ID || '480', 10);
  steamClient = steamworks.init(appId);
} catch (err) {
  console.log('Steamworks not initialized (running standalone):', err.message);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    backgroundColor: '#0b0a14',
    autoHideMenuBar: true,
    fullscreenable: true,
    webPreferences: {
      preload: path.join(__dirname, 'electron-preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile('index.html');
}

ipcMain.on('steam:unlockAchievement', (_ev, id) => {
  if (steamClient && steamClient.achievement) {
    try { steamClient.achievement.activate(id); } catch (e) {}
  }
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
