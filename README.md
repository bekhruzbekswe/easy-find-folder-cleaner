# Easy-Find Folder Cleaner

A lightweight Node.js automation that keeps your **Easy-Find Folder** tidy by automatically moving old files to a **Dump Folder** once a day.

## 🧠 Why This Exists

The goal is to keep the **download workflow fast and uncluttered**:

- You always download new files into `EASY-FIND-FOLDER` — easy to find and use instantly.
- The script runs once per day and moves files that **haven't been modified in the last 24 hours** to `DUMP-FOLDER`.
- You keep your workspace clean automatically without manual cleanup.

Basically:  
> "Download fast, work fast — let the script clean up yesterday's mess."

---

## ⚙️ How It Works

- Runs as a Node.js script (`cleanup.js`).
- Checks every file in your `EASY-FIND-FOLDER`.
- If the file **was not modified in the last 24 hours**, it moves it to `DUMP-FOLDER`.
- Sends a **macOS notification** when it completes, showing how many files were moved.
- Can be triggered manually or scheduled to run automatically once per day.

---

## 🧩 Features

✅ Automatically declutters your working folder  
✅ Ignores recently modified files  
✅ macOS native notifications  
✅ Safe — files are moved, not deleted  
✅ Easy to tweak thresholds (1 day, 3 days, etc.)  
✅ Logs all operations to `cleanup.log`

---

## 🪄 Setup

### 1. Clone or create the folder

Put `cleanup.js`, `config.json`, and your files inside a script folder:

```
~/Scripts/Easy-Find-Cleanup/
```

### 2. Create `config.json`

```json
{
  "EASY_FIND": "/Users/yourname/Downloads/EASY-FIND-FOLDER",
  "DUMP": "/Users/yourname/Downloads/DUMP-FOLDER",
  "MOVE_IF_OLDER_THAN_DAYS": 1
}
```

### 3. Test manually

```bash
node cleanup.js
```

You should see a macOS notification and your dump folder updated.

---

## 🕒 Automate Daily Run (macOS Launchd)

Run automatically once a day (e.g. 1:00 AM):

### 1. Create the plist file

Create `~/Library/LaunchAgents/com.easyfind.cleanup.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.easyfind.cleanup</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/local/bin/node</string>
    <string>/Users/yourname/Scripts/Easy-Find-Cleanup/cleanup.js</string>
  </array>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key><integer>1</integer>
    <key>Minute</key><integer>0</integer>
  </dict>
  <key>StandardOutPath</key>
  <string>/tmp/easyfind-cleanup.log</string>
  <key>StandardErrorPath</key>
  <string>/tmp/easyfind-cleanup-error.log</string>
</dict>
</plist>
```

### 2. Load the launch agent

```bash
launchctl load ~/Library/LaunchAgents/com.easyfind.cleanup.plist
```

### 3. Verify it's running

```bash
launchctl list | grep easyfind
```

---

## 🧰 Optional Tweaks

- **Change time window**: Modify `MOVE_IF_OLDER_THAN_DAYS` in `config.json` (e.g., `3` for 3 days)
- **Different schedule**: Edit the `Hour` and `Minute` values in the `.plist` file
- **Check logs**: View `~/Scripts/Easy-Find-Cleanup/cleanup.log` for operation history

---

## 📋 Example Notification

```
Folder Cleanup
Moved 6 file(s) to dump
```

---

## 🔧 Troubleshooting

**Script doesn't run automatically?**
- Check if Node.js path is correct: `which node`
- Update the path in `.plist` if needed
- Check error logs: `cat /tmp/easyfind-cleanup-error.log`

**Files not being moved?**
- Verify folder paths in `config.json`
- Check file permissions on both folders
- Review `cleanup.log` for error messages

---

## 🧩 License

MIT — do whatever you want, just don't blame it if it moves your memes.

---

## 👨‍💻 Author

Built for convenience by someone tired of a messy Downloads folder 😅  
Tested on macOS (Apple Silicon, Node.js 18+)