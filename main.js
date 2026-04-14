const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    fullscreen: false, 
    "toolbar": false,
// Để true nếu muốn mở lên là tràn màn hình ngay
    autoHideMenuBar: false, // Ẩn thanh menu (File, Edit...) cho chuyên nghiệp
    webPreferences: {
      nodeIntegration: true
    }
  });

  // Thay link này bằng đường dẫn Web App (link /exec) của bạn
  win.loadURL('https://script.google.com/macros/s/XXX_CUA_BAN_XXX/exec');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});