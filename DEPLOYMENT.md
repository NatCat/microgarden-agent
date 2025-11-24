# Deployment Guide

Complete guide for deploying AI Micro-Garden Planner to production.

## Prerequisites

- GitHub account
- Render account (free tier works)
- Groq API key (get one at https://console.groq.com)

## Step 1: Deploy Backend to Render

### Option A: Using Render Dashboard

1. **Sign up/Login to Render**: https://render.com

2. **Create New Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository

3. **Configure Service**:
   - **Name**: `microgarden-backend`
   - **Region**: Choose closest to your users
   - **Branch**: `main` (or your production branch)
   - **Root Directory**: Leave empty
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`

4. **Set Environment Variables**:
   - `GROQ_API_KEY`: Your Groq API key
   - `ENV`: `prod`
   - `LLM_MODEL`: `llama-3.1-70b-versatile` (or `mixtral-8x7b-32768`)
   - `FRONTEND_ORIGIN`: Will set after GitHub Pages deployment

5. **Click "Create Web Service"**

6. **Wait for deployment** (takes 2-5 minutes)

7. **Copy your backend URL**: Something like `https://microgarden-backend.onrender.com`

### Option B: Using render.yaml

1. The `render.yaml` file is already configured
2. In Render dashboard, go to "New" → "Blueprint"
3. Connect your repository
4. Render will auto-detect `render.yaml`
5. Review settings and create
6. Still need to manually set `GROQ_API_KEY` in Environment tab

## Step 2: Deploy Frontend to GitHub Pages

### Setup GitHub Pages

1. **Push code to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Update astro.config.mjs**:
   ```javascript
   export default defineConfig({
     // ...
     base: '/your-repo-name/',  // Replace with your actual repo name
   });
   ```

3. **Update frontend API URL**:
   Create `.env.production` in frontend directory:
   ```bash
   PUBLIC_API_URL=https://your-backend-url.onrender.com
   ```

4. **Build locally to test**:
   ```bash
   cd frontend
   npm run build
   ```

5. **Deploy using GitHub Actions** (recommended):

   Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages
   
   on:
     push:
       branches: [ main ]
   
   permissions:
     contents: read
     pages: write
     id-token: write
   
   jobs:
     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: 18
         - name: Install dependencies
           run: |
             cd frontend
             npm ci
         - name: Build
           run: |
             cd frontend
             npm run build
           env:
             PUBLIC_API_URL: ${{ secrets.PUBLIC_API_URL }}
         - uses: actions/configure-pages@v3
         - uses: actions/upload-pages-artifact@v1
           with:
             path: './frontend/dist'
         - id: deployment
           uses: actions/deploy-pages@v1
   ```

6. **Set GitHub Secret**:
   - Go to repository Settings → Secrets and variables → Actions
   - Add secret: `PUBLIC_API_URL` = `https://your-backend-url.onrender.com`

7. **Enable GitHub Pages**:
   - Go to Settings → Pages
   - Source: GitHub Actions
   - Save

8. **After first deployment**, copy your GitHub Pages URL

### Manual Deployment (Alternative)

```bash
cd frontend
npm run build

# Install gh-pages package
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run deploy
```

## Step 3: Update CORS Settings

1. **Go to Render Dashboard** → Your backend service

2. **Update Environment Variables**:
   - Set `FRONTEND_ORIGIN` to your GitHub Pages URL:
     - Example: `https://your-username.github.io/your-repo-name/`
   - Or if using custom domain: `https://your-domain.com`

3. **Redeploy** (or wait for auto-deploy on next push)

## Step 4: Verify Deployment

1. **Test Backend**:
   ```bash
   curl https://your-backend-url.onrender.com/health
   curl https://your-backend-url.onrender.com/api/test-llm
   ```

2. **Test Frontend**:
   - Open your GitHub Pages URL
   - Open browser DevTools → Console
   - Should see no CORS errors
   - Complete the form and test plan generation

3. **Check Logs**:
   - Render Dashboard → Logs tab
   - Look for any errors

## Troubleshooting

### CORS Errors

- **Problem**: Frontend can't connect to backend
- **Solution**: 
  - Verify `FRONTEND_ORIGIN` matches your GitHub Pages URL exactly
  - Check backend logs for CORS errors
  - Ensure backend URL is correct in `PUBLIC_API_URL`

### Backend Not Starting

- **Problem**: Service keeps restarting
- **Solution**:
  - Check Render logs for error messages
  - Verify `GROQ_API_KEY` is set correctly
  - Ensure all dependencies are in `requirements.txt`
  - Check that start command uses `$PORT` (not hardcoded)

### Frontend Build Fails

- **Problem**: GitHub Actions build failing
- **Solution**:
  - Check Actions logs for specific errors
  - Verify Node.js version in workflow
  - Ensure all dependencies are in `package.json`
  - Check that `PUBLIC_API_URL` secret is set

### LLM Not Working

- **Problem**: API returns errors from Groq
- **Solution**:
  - Verify `GROQ_API_KEY` is valid
  - Check Groq dashboard for rate limits
  - Try switching model (`LLM_MODEL` env var)
  - Check Render logs for detailed error messages

## Environment Variables Reference

### Backend (Render)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `GROQ_API_KEY` | Yes | Your Groq API key | `gsk_...` |
| `ENV` | No | Environment | `prod` |
| `LLM_MODEL` | No | Groq model name | `llama-3.1-70b-versatile` |
| `FRONTEND_ORIGIN` | Yes (prod) | GitHub Pages URL | `https://user.github.io/repo` |
| `PORT` | Auto | Server port | Set by Render |

### Frontend (GitHub Secrets)

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `PUBLIC_API_URL` | Yes | Render backend URL | `https://app.onrender.com` |

## Cost Estimates

### Render (Free Tier)
- **Free**: 750 hours/month
- **Backend**: ~$0/month (free tier sufficient for testing)
- **Upgrade**: $7/month for always-on

### Groq
- **Free**: Generous free tier
- **Cost**: Very affordable pay-as-you-go

### GitHub Pages
- **Free**: Unlimited for public repos

## Next Steps

- [ ] Set up monitoring (Render has built-in)
- [ ] Configure custom domain (optional)
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Add analytics (Google Analytics, etc.)

## Support

For issues, check:
- Render logs: Dashboard → Logs
- GitHub Actions: Repository → Actions tab
- Browser console: DevTools → Console

