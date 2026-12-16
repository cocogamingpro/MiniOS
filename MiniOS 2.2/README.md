# WebOS

A tiny operating system that runs in your browser, in a single HTML file. No build step, no dependencies.

- **Desktop** with draggable, minimizable windows and a taskbar
- **Files**: create, rename, open and delete folders and `.txt` files
- **Bin**: deleted items go here; restore them or empty it
- **Notepad**: edit `.txt` files (Ctrl/Cmd + S saves)
- **Terminal**: type `help` to list the commands
- **Browser**: search Wikipedia or the Internet Archive, play YouTube and Vimeo links, open other sites
- **Taskbar**: network status, battery percentage and a clock

Your files are saved in your browser’s local storage, so they stay between visits on the same browser and device.

## Run it on your computer

Open `index.html` in a browser. Chrome or Edge is recommended, because the battery percentage only works in Chromium-based browsers.

## Publish it with GitHub Pages

1. Sign in to GitHub, click **+** at the top right, then **New repository**. Give it a name (for example `webos`), keep it **Public**, and click **Create repository**.
2. On the new empty repository, click **uploading an existing file**. Drag `index.html` and `README.md` into the page and click **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, and click **Save**.
4. Wait a minute or two, then refresh the Pages settings. Your site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

To update the site later, open `index.html` in your repository, click the pencil icon (or upload a new copy) and commit. GitHub Pages redeploys on its own.

## Terminal commands

`help` `ls` `cd` `pwd` `mkdir` `touch` `cat` `echo text > file` (use `>>` to append) `cp` `mv` `rm` (moves to the Bin) `tree` `open` `browse` `status` `bin` `restore` `emptybin` `history` `date` `whoami` `clear` `exit`

## Browser limits

The Browser shows websites in an embedded frame. Sites that forbid this, including Google, the main YouTube site, Bing, Facebook and GitHub, show a message with an **Open in a new tab** button instead. Pasting a YouTube or Vimeo video link plays the video in the window, and Wikipedia and many other sites open normally. To open every site, use the desktop app described below.

## Desktop app (opens every site)

In a normal web page, Google, YouTube and other big sites refuse to appear inside the Browser window. The desktop version runs WebOS inside [Electron](https://www.electronjs.org/), a real browser engine, so the Browser window can open any site.

1. Install Node.js (the LTS version) from https://nodejs.org.
2. Put `index.html`, `main.js` and `package.json` in one folder, open a terminal in that folder (on Windows, type `cmd` in the folder’s address bar and press Enter) and run `npm install` once.
3. Run `npm run desktop` to open WebOS. Google and YouTube now open in the Browser window.

Signing in to Google may be refused inside an embedded browser, and sites that need copy protection (Netflix, Spotify) won’t play. The online version on GitHub Pages is unchanged. On Render, `npm start` serves the web version (a Static Site works too). Never run the desktop app on a server, because it needs a screen.
