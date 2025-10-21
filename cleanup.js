// ~/Scripts/Easy-downloads/cleanup.js
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

// Make sure you first create the folders and then change the config.json with them
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { EASY_FIND, DUMP, MOVE_IF_OLDER_THAN_DAYS } = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'config.json'))
);

const log = (msg) => {
  const line = `[${new Date().toISOString()}] ${msg}\n`;
  fs.appendFileSync(path.join(__dirname, 'cleanup.log'), line);
  console.log(msg);
};

const shouldMove = (stats) => {
      const now = Date.now();
      const daysSinceModified = (now - stats.mtimeMs) / 86400000;
      
      if ((now - stats.mtimeMs) < 600000) return false; // 10 min
      
      return daysSinceModified >= MOVE_IF_OLDER_THAN_DAYS;
};

const moveFile = (src, dest) => {
  try {
    if (fs.existsSync(dest)) {
      const { name, ext } = path.parse(dest);
      dest = path.join(path.dirname(dest), `${name}-${Date.now()}${ext}`);
    }
    fs.renameSync(src, dest);
    log(`Moved: ${path.basename(src)} -> ${dest}`);
  } catch (err) {
    log(`❌ Failed to move ${src}: ${err.message}`);
  }
};

function showNotification(summary) {
      spawn('terminal-notifier', [
        '-title', 'Folder Cleanup',
        '-message', summary,
        '-sound', 'default',
        '-appIcon', '/Users/macbookpro/Scripts/Easy-downloads/icon.png',
        '-sender', 'com.apple.finder'
      ], {
        detached: true,
        stdio: 'ignore'
      }).unref();
}  

const cleanup = () => {
  let movedCount = 0;

  for (const file of fs.readdirSync(EASY_FIND)) {
    if (file.startsWith('.')) continue;
    
    const src = path.join(EASY_FIND, file);
    try {
      const stats = fs.statSync(src);
      if (stats.isFile() && shouldMove(stats)) {
        moveFile(src, path.join(DUMP, file));
        movedCount++;
      }
    } catch (err) {
      log(`Error reading ${file}: ${err.message}`);
    }
  }

  const summary = movedCount > 0 
    ? `Moved ${movedCount} file(s) to dump` 
    : 'No old files found';
  
  log(summary);
  showNotification(summary);
};

cleanup();