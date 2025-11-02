# ⚡ Quick Command Reference

Copy and paste these commands in order:

## 1. Fix Vulnerabilities

```bash
cd client
npm audit fix
npm update
cd ../server
npm audit fix
npm update
cd ..
```

## 2. Initialize Git & Push to GitHub

```bash
# Initialize (if needed)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - NoteWise app"

# Add remote (REPLACE YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/notewise-app.git

# Push
git branch -M main
git push -u origin main
```

**First time?** You'll need to login to GitHub in browser when prompted.

---

## After Deployment:

### Update Environment Variable in Vercel:

1. Go to Vercel → Your Project → Settings → Environment Variables
2. Add: `REACT_APP_API_URL` = `https://your-backend-url.onrender.com`
3. Redeploy

---

## Test Locally First (Optional):

```bash
# Terminal 1 - Backend
cd server
npm install
npm start

# Terminal 2 - Frontend
cd client
npm install
npm start
```

Then visit: `http://localhost:3000`
