const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  renameFile: (oldPath, newPath) => ipcRenderer.invoke('rename-file', oldPath, newPath),
  getBasename: (filePath) => ipcRenderer.invoke('get-basename', filePath),
  getDirname: (filePath) => ipcRenderer.invoke('get-dirname', filePath),
})