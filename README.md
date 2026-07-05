# ANTI_HARM_LIGHT 🛡️👁️

**ANTI_HARM_LIGHT** is a lightweight, intuitive cross-platform desktop application built with Electron. It is specifically engineered to protect your eyes from digital strain by allowing real-time, synchronized adjustments of both **screen brightness** and **color temperature**. 

Unlike standard display utilities that conflict with each other, ANTI_HARM_LIGHT safely overrides and synchronizes with Linux backends (like `gammastep` or `redshift`) to ensure a smooth, personalized eye-care experience without resetting your display configuration.

---

## ✨ Features

*   **Dual-Engine Sync:** Control both brightness and color temperature simultaneously without one resetting the other.
*   **System Harmony:** Automatically halts background display daemons on startup and safely restores them (`gammastep-indicator`) upon exit.
*   **System Tray Integration:** Runs quietly in the background with a dedicated tray icon for quick access.
*   **Custom Presets:** Fast switching between normal profiles and eye-protection modes.
*   **Linux Native Integration:** Built to work cleanly on modern Linux desktop environments (like Kali Linux Xfce/GNOME).

---

## 🚀 Getting Started

### Prerequisites

To control display profiles on Linux, ensure you have `gammastep` installed:

'''bash
sudo apt update
sudo apt install gammastep gammastep-indicator -y

Development Setup

Clone the repository and run the application locally:
Bash

# Clone the repository
git clone [https://github.com/Teddy-Hope/ANTI_HARM_LIGHT.git](https://github.com/Teddy-Hope/ANTI_HARM_LIGHT.git)

# Navigate into the project directory
cd ANTI_HARM_LIGHT

# Install project dependencies
npm install

# Run the app in development mode
npm start

Building the Package

To package the application into a redistributable Linux .deb installer:
Bash

npm run dist

The generated installer will be located in the dist/ directory.
📦 Installation (.deb Package)

If you are installing the pre-packaged .deb file on a Debian-based distribution (like Kali Linux or Ubuntu):
Bash

sudo dpkg -i dist/anti-harm-light_1.0.0_amd64.deb

🛠️ Tech Stack

    Backend/Core: Electron (Node.js)

    Frontend: HTML5, CSS3, JavaScript

    System Integration: Native child processes executing shell commands (gammastep)

📄 License

This project is open-source and available under the MIT License.
