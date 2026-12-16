const { app, BrowserWindow, session } = require('electron');

// Links that ask for a new window load in the same Browser page instead
app.on('web-contents-created', (_, c) => {
  if (c.getType() === 'webview') {
    c.setWindowOpenHandler(({ url }) => { c.loadURL(url); return { action: 'deny' }; });
  }
});

app.whenReady().then(() => {
  // Look like a normal Chrome to websites
  const s = session.fromPartition('persist:browser');
  s.setUserAgent(s.getUserAgent().replace(/ Electron\/\S+/, '').replace(/ webos\/\S+/i, ''));

  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    autoHideMenuBar: true,
    backgroundColor: '#111830',
    webPreferences: { webviewTag: true }
  });
  win.loadFile('index.html');
});

app.on('window-all-closed', () => app.quit());
