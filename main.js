const { app, BrowserWindow, ipcMain, Tray, Menu } = require('electron');
const { exec } = require('child_process');
const path = require('path');

let win = null;
let tray = null;

let state = {
    brightness: 1.0,
    temp: 6500
};

function applyAntiHarmSettings() {
    const cmd = `gammastep -O ${state.temp} -b ${state.brightness} -P`;
    exec(cmd, (error) => {
        if (error) console.error(`Execution Error: ${error}`);
    });
}

function createWindow() {
    win = new BrowserWindow({
        width: 420,
        height: 650,
        icon: path.join(__dirname, 'image', 'icon.png'),
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    win.loadFile('index.html');

    tray = new Tray(path.join(__dirname, 'image', 'icon.png'));
    const contextMenu = Menu.buildFromTemplate([
        { label: 'ክፈት', click: () => win.show() },
        { type: 'separator' },
        { label: 'ውጣ', click: () => { app.isQuitting = true; app.quit(); } }
    ]);
    tray.setContextMenu(contextMenu);

    win.on('close', (e) => {
        if (!app.isQuitting) {
            e.preventDefault();
            win.hide();
        }
    });
}

ipcMain.on('set-brightness', (event, level) => {
    state.brightness = Math.max(0.1, level / 100);
    applyAntiHarmSettings();
});

ipcMain.on('set-temperature', (event, temp) => {
    state.temp = temp;
    applyAntiHarmSettings();
});

// አፑ ሙሉ በሙሉ ሲዘጋ (Tray ላይ Exit ስትለው)
app.on('will-quit', () => {
    // 1. መጀመሪያ ያንተን አፕ ለውጦች ያጠፋል
    exec('gammastep -x', () => {
        // 2. የሊኑክስን መደበኛ Gammastep Indicator መልሶ ከበስተጀርባ ያስነሳዋል
        exec('gammastep-indicator &');
    });
});

// አፑ ሲነሳ
app.whenReady().then(() => {
    // የሊኑክስን auto-mode ለጊዜው ያቆመዋል (ያንተ አፕ እንዲቆጣጠር)
    exec('pkill gammastep', () => {
        createWindow();
    });
});

app.on('before-quit', () => app.isQuitting = true);