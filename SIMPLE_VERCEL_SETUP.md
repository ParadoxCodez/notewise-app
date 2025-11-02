# ✅ SIMPLE Vercel Setup (Step-by-Step)

## Ignore vercel.json - Configure in Dashboard Instead!

### Step 1: Import Project
1. Go to [vercel.com](https://vercel.com) → Dashboard
2. Click **"Add New..."** → **"Project"**
3. Find your GitHub repository → Click **"Import"**

### Step 2: Configure (IMPORTANT!)

**Click on "Build and Output Settings" → Click "Edit"**

Then set EXACTLY these values:

```
☑ Override (Check this box!)

Framework Preset: Create React App

Root Directory: client

Build Command: npm install && npm run build

Output Directory: build

Install Command: npm install

Node.js Version: 18.x (or 20.x)
```

### Step 3: Environment Variables (Skip for now - add after backend is deployed)

Leave empty for now. You'll add `REACT_APP_API_URL` later.

### Step 4: Deploy
Click **"Deploy"** button at bottom

Wait 2-3 minutes...

### Step 5: Check Result

If successful: You'll see ✅ "Ready" with a URL!

If failed: Check the error log and see `VERCEL_TROUBLESHOOTING.md`

---

## 🔄 If Deployment Failed:

1. **Check the error message** in Vercel dashboard
2. **Verify Root Directory** is `client` (NOT `/`)
3. **Try these settings:**
   - Root Directory: `client`
   - Build Command: `cd client && npm install && npm run build`
   - Output Directory: `client/build`

---

## 📱 After Successful Deployment:

1. Copy your Vercel URL (e.g., `https://notewise-app.vercel.app`)
2. Deploy backend to Render.com
3. Come back to Vercel → Add environment variable
4. Redeploy frontend

---

## Need Help?

Share:
1. The error message from Vercel
2. Screenshot of your Build Settings

