# 📤 Complete Guide: Push to GitHub & Deploy to Vercel

## Step 1: Push Code to GitHub 🐙

### 1a. Open Command Prompt/Terminal

- Press `Windows Key + R`
- Type: `cmd` and press Enter
- OR: Right-click in your project folder → "Open PowerShell here"

### 1b. Navigate to Your Project Folder

```bash
cd "C:\Users\PARAM MEHTA\Downloads\NoteWise note taking app (Community)"
```

### 1c. Initialize Git (if not already done)

```bash
git init
```

### 1d. Add All Files

```bash
git add .
```

### 1e. Commit the Changes

```bash
git commit -m "Initial commit - NoteWise app with all fixes"
```

### 1f. Connect to GitHub

**First, create a GitHub repository:**

1. Go to [github.com](https://github.com) and sign in (or create account)
2. Click the **"+"** icon (top right) → **"New repository"**
3. Name it: `notewise-app`
4. Choose **Public** (or Private if you prefer)
5. **DO NOT** check "Initialize with README" (you already have files)
6. Click **"Create repository"**

**Then connect your local code:**

```bash
# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/notewise-app.git
```

**Example:** If your username is `john123`, it would be:

```bash
git remote add origin https://github.com/john123/notewise-app.git
```

### 1g. Push to GitHub

```bash
git branch -M main
git push -u origin main
```

**⚠️ First time?** You'll be asked to login:

- Browser window will open
- Sign in to GitHub
- Authorize Git
- Come back to terminal

---

## Step 2: Deploy to Vercel 🚀

### 2a. Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (easiest!)
4. Authorize Vercel to access your GitHub

### 2b. Import Your Project

1. In Vercel dashboard, click **"Add New..."** → **"Project"**
2. You'll see your GitHub repositories
3. Find **"notewise-app"** → Click **"Import"**

### 2c. Configure Settings (IMPORTANT!)

**Click "Edit" next to "Build and Output Settings"**

Set these EXACT values:

```
☑ Override (Check this box!)

Framework Preset: Create React App

Root Directory: client

Build Command: npm run build
(Or leave empty - Vercel will auto-detect)

Output Directory: build

Install Command: npm install
(Or leave empty)

Node.js Version: 18.x (or 20.x)
```

**CRITICAL:** Root Directory MUST be `client` (NOT `/` or empty!)

### 2d. Deploy!

1. Click **"Deploy"** button at the bottom
2. Wait 2-3 minutes...
3. ✅ You'll see "Ready" when done!
4. Click your project name to get the URL (e.g., `https://notewise-app.vercel.app`)

---

## Step 3: Test Your Deployment ✅

1. Open the Vercel URL in your browser
2. Your app should load! 🎉

---

## 🔄 Future Updates

**Every time you make changes:**

```bash
# 1. Add changes
git add .

# 2. Commit
git commit -m "Description of your changes"

# 3. Push to GitHub
git push

# 4. Vercel auto-deploys! (No need to do anything else)
```

---

## 🆘 Troubleshooting

### "Repository not found"

- Make sure you created the repo on GitHub first
- Check your username in the URL is correct
- Make sure repo is Public (or you've given Vercel access)

### "Permission denied"

- You need to login to GitHub
- Run: `git push -u origin main` again
- Browser will open for authentication

### "Build Failed" on Vercel

- Check Root Directory is set to `client`
- Check Build Command is `npm run build`
- Check Output Directory is `build`

### "Module not found"

- Root Directory must be `client`
- Go to Settings → General → Root Directory
- Set it to `client` and redeploy

---

## ✅ Quick Checklist

**GitHub:**

- [ ] Created GitHub account
- [ ] Created repository named `notewise-app`
- [ ] Ran `git init`
- [ ] Ran `git add .`
- [ ] Ran `git commit -m "Initial commit"`
- [ ] Ran `git remote add origin ...`
- [ ] Ran `git push -u origin main`

**Vercel:**

- [ ] Created Vercel account
- [ ] Imported GitHub repository
- [ ] Set Root Directory to `client`
- [ ] Clicked Deploy
- [ ] Got deployment URL

---

## 🎯 You're Done!

Your app is now:

- ✅ On GitHub (version control)
- ✅ Deployed on Vercel (live on internet)
- ✅ Ready to share with anyone!

Next step: Deploy backend to Render.com, then connect frontend to backend! 🚀
