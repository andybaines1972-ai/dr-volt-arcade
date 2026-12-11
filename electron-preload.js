const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  unlockAchievement: (id) => ipcRenderer.send('steam:unlockAchievement', id),
  isDesktop: true
});
