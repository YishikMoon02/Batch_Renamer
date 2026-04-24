const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  openFiles: () => ipcRenderer.invoke('open-files'),
  renameFile: (oldPath, newPath) => ipcRenderer.invoke('rename-file', oldPath, newPath),
  getDirname: (filePath) => ipcRenderer.invoke('get-dirname', filePath),
  getBasename: (filePath) => ipcRenderer.invoke('get-basename', filePath),
})