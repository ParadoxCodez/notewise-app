# 🔧 Fix: "Root Directory client does not exist"

## Problem:
The `client` folder isn't in your GitHub repository, so Vercel can't find it.

## Solution: Push the Client Folder to GitHub

### Step 1: Check if client folder needs to be added

Run these commands:

```bash
# Check what's tracked
git ls-files client

# Check what's not tracked
git status
```

### Step 2: Add and Push Client Folder

If the client folder files aren't in git, run:

```bash
# Add client folder (and all its files)
git add client/

# Add the updated vercel.json
git add vercel.json

# Commit
git commit -m "Add client folder and fix Vercel config"

# Push to GitHub
git push
```

### Step 3: Verify on GitHub

1. Go to your GitHub repository: `https://github.com/YOUR_USERNAME/notewise-app`
2. Check if you see a `client` folder
3. If you see it, go back to Vercel and try again

### Step 4: Configure Vercel

After pushing:

1. Go to Vercel → Your Project → **Settings** → **General**
2. Scroll to **"Root Directory"**
3. Make sure it's set to: `client`
4. If still showing error, try:
   - Delete the project in Vercel
   - Re-import from GitHub
   - Set Root Directory to `client` during import

---

## Alternative: If Client Folder Still Missing

If `git add client/` doesn't work, check `.gitignore`:

```bash
# Check if client is ignored
git check-ignore -v client
```

If client is ignored, you need to force add it:

```bash
git add -f client/
git commit -m "Add client folder"
git push
```

---

## Quick Fix Summary:

```bash
git add client/
git add vercel.json
git commit -m "Add client folder to repository"
git push
```

Then in Vercel: Set Root Directory = `client` ✅

