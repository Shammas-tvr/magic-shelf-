const { app, BrowserWindow, shell, ipcMain } = require('electron')
const path = require('path')
const fs = require('fs')

const isDev = process.env.NODE_ENV === 'development'

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: 'Magic Shelf Billing',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  })

  if (isDev) {
    win.loadURL('http://localhost:5173')
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  win.setMenuBarVisibility(false)
}

// Save PDF handler
ipcMain.handle('save-pdf', async (event, { pdfBase64, fileName }) => {
  try {
    // Create Invoices folder on Desktop
    const desktopPath = path.join(app.getPath('desktop'), 'Invoices')
    if (!fs.existsSync(desktopPath)) {
      fs.mkdirSync(desktopPath, { recursive: true })
    }

    const filePath = path.join(desktopPath, fileName)
    const base64Data = pdfBase64.replace(/^data:application\/pdf;base64,/, '')
    fs.writeFileSync(filePath, base64Data, 'base64')

    // Open the Invoices folder after saving
    shell.openPath(desktopPath)

    return { success: true, filePath }
  } catch (err) {
    return { success: false, error: err.message }
  }
})

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  app.quit()
})

// Store default printer after first selection
let defaultPrinter = null

ipcMain.handle('get-printers', async (event) => {
  const win = BrowserWindow.getAllWindows()[0]
  const printers = await win.webContents.getPrintersAsync()
  return printers
})

ipcMain.handle('silent-print', async (event, printerName) => {
  const win = BrowserWindow.getAllWindows()[0]

  // Save printer for future use
  if (printerName) defaultPrinter = printerName

  return new Promise((resolve) => {
    win.webContents.print(
      {
        silent: defaultPrinter ? true : false,
        deviceName: defaultPrinter || '',
        printBackground: true,
        margins: {
          marginType: 'custom',
          top: 10,
          bottom: 10,
          left: 10,
          right: 10
        }
      },
      (success, errorType) => {
        if (success) resolve({ success: true })
        else resolve({ success: false, error: errorType })
      }
    )
  })
})