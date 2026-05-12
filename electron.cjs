const { app, BrowserWindow, screen, ipcMain, Tray, Menu, nativeImage } = require('electron');
const path = require('path');

let win = null;
let tray = null;

function resolveAsset(relative) {
  return app.isPackaged
    ? path.join(process.resourcesPath, relative)
    : path.join(__dirname, relative);
}

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  const iconPath = resolveAsset('public/cat_icon.ico');
  const fallbackIconPath = resolveAsset('public/cat.png');
  let appIcon = nativeImage.createFromPath(iconPath);
  if (appIcon.isEmpty()) appIcon = nativeImage.createFromPath(fallbackIconPath);

  win = new BrowserWindow({
    width: 360,
    height: 540,
    x: width - 380,
    y: height - 580,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    movable: true,
    skipTaskbar: false,
    icon: appIcon,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });

  if (!tray) {
    tray = new Tray(appIcon);
    const contextMenu = Menu.buildFromTemplate([
      { label: 'Show', click: () => win && win.show() },
      { label: 'Hide', click: () => win && win.hide() },
      { type: 'separator' },
      { label: 'Quit', click: () => app.quit() },
    ]);
    tray.setToolTip('Pixel Weather');
    tray.setContextMenu(contextMenu);
    tray.on('click', () => {
      if (!win) return;
      if (win.isVisible()) win.hide();
      else win.show();
    });
  }

  const indexHtml = path.join(__dirname, 'dist', 'index.html');
  win.loadFile(indexHtml);
}

ipcMain.on('window:close', () => app.quit());
ipcMain.on('window:minimize', () => win && win.hide());

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
