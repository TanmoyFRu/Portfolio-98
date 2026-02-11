import './style.css';

class WindowManager {
  constructor() {
    this.windows = [];
    this.zIndex = 100;
    this.desktop = document.getElementById('desktop');
    if (!this.desktop) return;
    this.init();
  }

  init() {
    this.updateClock();
    setInterval(() => this.updateClock(), 1000);
    this.createDesktopIcons();
    this.initStartMenu();
  }

  initStartMenu() {
    const btn = document.getElementById('start-button');
    const menu = document.getElementById('start-menu');
    btn.onclick = () => {
      const isVisible = menu.style.display === 'flex';
      menu.style.display = isVisible ? 'none' : 'flex';
    };
    document.addEventListener('mousedown', (e) => {
      if (!menu.contains(e.target) && !btn.contains(e.target)) {
        menu.style.display = 'none';
      }
    });
  }

  createDesktopIcons() {
    const iconsArea = document.createElement('div');
    iconsArea.id = 'desktop-icons';
    this.desktop.appendChild(iconsArea);

    const apps = [
      { id: 'about', title: 'My Documents', icon: '/my_docs.png' },
      { id: 'projects', title: 'Network Neighbors', icon: '/network.png' },
      { id: 'contact', title: 'Outlook Express', icon: '/outlook.png' }
    ];

    apps.forEach(app => {
      const icon = document.createElement('div');
      icon.className = 'desktop-icon';
      icon.innerHTML = `
        <div class="icon-image" style="background-image: url('${app.icon}')"></div>
        <div class="icon-text">${app.title}</div>
      `;
      icon.onclick = () => this.openApp(app.id);
      iconsArea.appendChild(icon);
    });
  }

  openApp(id) {
    if (id === 'about') {
      this.createWindow('My Documents', `
        <h1>Tanmoy Dev</h1>
        <p>Full-Stack Developer & UI Enthusiast</p>
        <hr>
        <h3>Core Technologies</h3>
        <ul>
          <li>React, Next.js, Vite</li>
          <li>GSAP, Framer Motion</li>
          <li>Tailwind CSS, Vanilla CSS</li>
        </ul>
      `);
    } else if (id === 'projects') {
      this.createWindow('Network Neighbors', `
        <h3>Active Connections</h3>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 10px;">
          <div class="win-outset" style="padding: 10px;">
            <strong>Portfolio V1</strong><br>
            React-based creative site.
          </div>
          <div class="win-outset" style="padding: 10px;">
            <strong>Design System</strong><br>
            Custom UI component library.
          </div>
        </div>
      `);
    } else if (id === 'contact') {
      this.createWindow('Outlook Express', `
        <form>
          <div style="margin-bottom: 5px;">To: tanmoy@creative.dev</div>
          <div style="margin-bottom: 5px;">Subject: Project Inquiry</div>
          <textarea style="width: 100%; height: 120px;" class="win-inset"></textarea>
          <br>
          <button type="button" class="win-outset" style="padding: 5px 20px;">Send Mail</button>
        </form>
      `);
    }
  }

  createWindow(title, content) {
    const win = document.createElement('div');
    win.className = 'window win-outset active';
    win.style.left = (50 + (this.windows.length * 20)) + 'px';
    win.style.top = (50 + (this.windows.length * 20)) + 'px';
    win.style.zIndex = this.zIndex++;

    document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));

    win.innerHTML = `
      <div class="title-bar">
        <div class="title-bar-text">${title}</div>
        <div class="title-bar-controls">
          <button aria-label="Minimize" class="win-outset">_</button>
          <button aria-label="Maximize" class="win-outset">[]</button>
          <button aria-label="Close" class="win-outset" onclick="this.closest('.window').remove()">X</button>
        </div>
      </div>
      <div class="window-content win-inset">
        ${content}
      </div>
    `;

    win.onmousedown = () => {
      document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
      win.classList.add('active');
      win.style.zIndex = this.zIndex++;
    };

    this.desktop.appendChild(win);
    this.windows.push(win);
    this.makeDraggable(win);
  }

  makeDraggable(win) {
    const titleBar = win.querySelector('.title-bar');
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    titleBar.onmousedown = (e) => {
      e.preventDefault();
      win.style.zIndex = this.zIndex++;
      pos3 = e.clientX;
      pos4 = e.clientY;
      document.onmouseup = () => {
        document.onmouseup = null;
        document.onmousemove = null;
      };
      document.onmousemove = (e) => {
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        win.style.top = (win.offsetTop - pos2) + "px";
        win.style.left = (win.offsetLeft - pos1) + "px";
      };
    };
  }

  updateClock() {
    const now = new Date();
    const clock = document.getElementById('clock');
    if (clock) {
      clock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  }
}

async function runBootSequence() {
  const output = document.getElementById('bios-output');
  const lines = [
    'NEO-95 BIOS Version 1.0.4',
    'Copyright (C) 2026 Tanmoy Dev',
    ' ',
    'CPU: JS Engine v8.0',
    'Memory: 640KB OK',
    'Searching for boot record...',
    'Found: /src/main.js',
    'Loading Neo-OS...',
    '...',
    'Starting system services...',
    'Ready.'
  ];

  for (const line of lines) {
    const div = document.createElement('div');
    div.className = 'bios-line';
    div.textContent = line;
    output.appendChild(div);
    div.style.visibility = 'visible';
    await new Promise(r => setTimeout(r, Math.random() * 300 + 100));
  }

  await new Promise(r => setTimeout(r, 500));
  document.getElementById('loading-screen').style.display = 'none';
  document.getElementById('desktop').style.display = 'block';
  document.getElementById('taskbar').style.display = 'flex';

  const wm = new WindowManager();
  wm.createWindow('Welcome.exe', `
    <h2>Welcome to my Portfolio</h2>
    <p>This is a Neo-Retro experience built with Vite and Vanilla JS.</p>
    <hr>
    <p>Double-click icons on the desktop to explore.</p>
  `);
}

document.addEventListener('DOMContentLoaded', () => {
  runBootSequence();
});
