const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    // Ícone opcional (se tiver um arquivo icon.png na raiz)
    // icon: path.join(__dirname, 'icon.png')
  });

  // Remove o menu padrão do topo (File, Edit...) se quiser um visual mais limpo
  win.setMenuBarVisibility(false);

  // Carrega o arquivo index.html que será gerado na pasta dist
  win.loadFile(path.join(__dirname, 'dist', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});