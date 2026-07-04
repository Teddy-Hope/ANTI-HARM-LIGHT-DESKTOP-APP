const { ipcRenderer } = require('electron');

const bSlider = document.getElementById('brightness');
const tSlider = document.getElementById('temp');

bSlider.oninput = () => {
    document.getElementById('bVal').innerText = bSlider.value;
    ipcRenderer.send('set-brightness', bSlider.value);
};

tSlider.oninput = () => {
    document.getElementById('tVal').innerText = tSlider.value;
    ipcRenderer.send('set-temperature', tSlider.value);
};

function setPreset(temp, brightness) {
    document.getElementById('tVal').innerText = temp;
    document.getElementById('bVal').innerText = brightness;
    bSlider.value = brightness;
    tSlider.value = temp;
    ipcRenderer.send('set-brightness', brightness);
    ipcRenderer.send('set-temperature', temp);
}

// አፑን ሳይዘጉ ብርሃኑን ወደ ኖርማል መመለሻ
function turnOff() {
    setPreset(6500, 100);
}