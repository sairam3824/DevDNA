# Deployment Guide

## Vercel (Recommended)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Add environment variable (optional):
   - `GITHUB_TOKEN` - Your GitHub personal access token
5. Deploy

## Manual Deployment

```bash
npm run build
npm start
```

## Environment Variables

Optional: Add to `.env.local` or Vercel dashboard:

```
GITHUB_TOKEN=your_github_token
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

Get GitHub token from: https://github.com/settings/tokens
