const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
const { url } = require('./config.json');
const ORIGIN = new URL(url).origin;

// Spielstand liegt nur auf dem Server. Lokal bleibt nur das Anmelde-Cookie.
function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 1000, minHeight: 700,
    title: 'Keyslayer', backgroundColor: '#0d1a17',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, devTools: false }
  });
  const external = (u) => { if (u.startsWith('https://')) shell.openExternal(u); };
  win.webContents.setWindowOpenHandler(({ url: u }) => { external(u); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, u) => {
    if (new URL(u).origin !== ORIGIN) { e.preventDefault(); external(u); }
  });
  win.webContents.on('did-fail-load', (e, code, desc, failed, isMainFrame) => {
    if (isMainFrame && code !== -3) win.loadFile('offline.html', { query: { url } });
  });
  win.loadURL(url);
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    const w = BrowserWindow.getAllWindows()[0];
    if (w) { if (w.isMinimized()) w.restore(); w.focus(); }
  });
  app.whenReady().then(() => { Menu.setApplicationMenu(null); createWindow(); });
  app.on('window-all-closed', () => app.quit());
}
