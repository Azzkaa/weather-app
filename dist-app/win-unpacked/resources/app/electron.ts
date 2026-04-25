import { app, BrowserWindow, screen, ipcMain, Tray, Menu, nativeImage } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let win: BrowserWindow | null = null;
let tray: Tray | null = null;

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  // FIX: The "Safe Path" for the icon in both dev and production
  const iconPath = app.isPackaged 
    ? path.join(process.resourcesPath, 'public/cat-icon.ico') 
    : path.join(__dirname, 'public/cat-icon.ico');

  const appIcon = nativeImage.createFromPath(iconPath);

  win = new BrowserWindow({
    width: 450,
    height: 450,
    x: width - 450,
    y: height - 450,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    movable: true,
    icon: appIcon, // <--- SETS THE TASKBAR ICON FOR PRODUCTION
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  // Tray Setup (The Side Icon)
  if (!tray) {
    tray = new Tray(appIcon);
    const contextMenu = Menu.buildFromTemplate([
      { label: 'Restore Cat', click: () => win?.show() },
      { type: 'separator' },
      { label: 'Quit', click: () => app.quit() }
    ]);
    tray.setToolTip('Cat Weather Tabuk');
    tray.setContextMenu(contextMenu);
  }

  win.loadFile(path.join(__dirname, 'dist/index.html'));
  win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
}

ipcMain.on('close-app', () => {
  app.quit();
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});