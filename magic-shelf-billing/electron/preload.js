const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  savePDF: (data) => ipcRenderer.invoke('save-pdf', data),
  silentPrint: (printerName) => ipcRenderer.invoke('silent-print', printerName),
  getPrinters: () => ipcRenderer.invoke('get-printers')
})