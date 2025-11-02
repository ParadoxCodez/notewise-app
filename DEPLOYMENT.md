# Deployment Guide for NoteWise

This guide will help you deploy NoteWise to run on your phone as an app.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Free & Easy)

**For Frontend Only:**

1. Create account at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm install -g vercel`
3. In the project root, run:
   ```bash
   cd client
   vercel
   ```
4. Follow the prompts to deploy

**Using GitHub:**

1. Push your code to GitHub
2. Go to vercel.com and import your repository
3. Set build command: `cd client && npm install && npm run build`
4. Set output directory: `client/build`
5. Deploy!

**Backend Deployment:**

- Use [Render.com](https://render.com) or [Railway.app](https://railway.app) (both free)
- Or use Vercel Serverless Functions

### Option 2: Netlify (Alternative - Free)

1. Create account at [netlify.com](https://netlify.com)
2. Push code to GitHub
3. In Netlify, click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `cd client && npm install && npm run build`
   - Publish directory: `client/build`
6. Deploy!

### Option 3: Render (Full Stack - Free)

1. Create account at [render.com](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repo
4. Settings:
   - Build Command: `cd client && npm install && npm run build`
   - Start Command: `cd server && npm install && npm start`
   - Environment: Node

## 📱 Making it Work on Your Phone

### As Progressive Web App (PWA):

1. **After deployment**, visit your app URL on your phone
2. **On Android:**

   - Chrome: Tap menu → "Add to Home Screen"
   - This installs it like a native app!

3. **On iOS:**
   - Safari: Tap Share button → "Add to Home Screen"
   - Works like a native app!

### The app includes:

- ✅ PWA manifest (for app-like experience)
- ✅ Service worker (for offline support)
- ✅ Mobile-responsive design
- ✅ Install prompt support

## 🔧 Fixing Security Vulnerabilities

Run these commands to update dependencies:

```bash
# Update frontend dependencies
cd client
npm audit fix
npm update

# Update backend dependencies
cd ../server
npm audit fix
npm update
```

If vulnerabilities persist:

```bash
npm audit fix --force
```

## 🌐 Environment Variables

Create `.env` file in `client` folder:

```
REACT_APP_API_URL=https://your-backend-url.com
```

For production backend, update `client/src/App.js`:

```javascript
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
```

Then in all API calls, use `API_URL` instead of hardcoded localhost.

## 📝 Quick Deploy Checklist

- [ ] Update all dependencies (`npm audit fix`)
- [ ] Build frontend (`cd client && npm run build`)
- [ ] Test locally
- [ ] Push to GitHub
- [ ] Deploy frontend (Vercel/Netlify)
- [ ] Deploy backend (Render/Railway)
- [ ] Update API URLs in frontend
- [ ] Test on mobile browser
- [ ] Add to home screen
- [ ] Enjoy your app! 🎉

## 🔗 Recommended Setup

**Frontend:** Vercel (vercel.com)

- Free, fast, automatic HTTPS
- Perfect for React apps

**Backend:** Render.com or Railway.app

- Free tier available
- Easy database setup if needed later

**Combined:** You can also deploy both on Render as separate services!
