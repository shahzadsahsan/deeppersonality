# Deployment Guide

This guide covers deploying the Deep Personality Assessment app to various platforms.

## Table of Contents
- [Vercel (Recommended)](#vercel-recommended)
- [Railway](#railway)
- [Render](#render)
- [Docker / Self-Hosted](#docker--self-hosted)
- [Post-Deployment Setup](#post-deployment-setup)

---

## Vercel (Recommended)

Vercel provides the easiest deployment with built-in cron job support.

### Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (free tier works)

### Steps

#### 1. Push to Git Repository

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/deep-personality.git
git push -u origin main
```

#### 2. Import Project in Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your Git repository
4. Vercel will auto-detect Next.js configuration

#### 3. Configure Environment Variables

In Vercel dashboard → Settings → Environment Variables, add:

```env
# Database (choose one option)

# Option A: Vercel Postgres
DATABASE_URL=$POSTGRES_URL  # Auto-populated if you add Vercel Postgres

# Option B: External Postgres (Railway, Supabase, Neon, etc.)
DATABASE_URL=postgresql://user:password@host:5432/database?schema=public

# Cron Job Secret
CRON_SECRET=<generate-random-secret>
```

**Generate CRON_SECRET:**
```bash
openssl rand -base64 32
```

#### 4. Add Vercel Postgres (Option A)

1. Go to Storage tab in your Vercel project
2. Click "Create Database" → "Postgres"
3. Connect to your project
4. Vercel will automatically set `DATABASE_URL`

#### 5. Run Database Migrations

**Option 1: Local** (with Vercel Postgres connection string)
```bash
# Get connection string from Vercel dashboard
export DATABASE_URL="postgresql://..."
npx prisma db push
```

**Option 2: Via Vercel CLI**
```bash
vercel env pull .env.local
npx prisma db push
```

#### 6. Deploy

```bash
git push origin main
```

Vercel will automatically:
- Build and deploy your app
- Set up cron jobs from `vercel.json`
- Run the cleanup job daily at 2 AM UTC

#### 7. Verify Cron Job

1. Go to Vercel dashboard → Settings → Cron Jobs
2. Verify `/api/cron/cleanup` is scheduled for `0 2 * * *`
3. Test manually: Click "Invoke" button

---

## Railway

Railway is a great alternative with simple database setup.

### Steps

#### 1. Create Railway Account

Sign up at [railway.app](https://railway.app)

#### 2. Create New Project

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Connect your repository

#### 3. Add PostgreSQL Database

1. Click "+ New" → "Database" → "Add PostgreSQL"
2. Railway will provision a Postgres instance
3. Database URL will be available as `${{Postgres.DATABASE_URL}}`

#### 4. Configure Environment Variables

In your service settings → Variables:

```env
DATABASE_URL=${{Postgres.DATABASE_URL}}
CRON_SECRET=<generate-random-secret>
```

#### 5. Run Migrations

**Option 1: Railway CLI**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and link project
railway login
railway link

# Run migrations
railway run npx prisma db push
```

**Option 2: Add to Dockerfile**
Add build command in Railway settings:
```
Build Command: npm install && npx prisma generate && npx prisma db push && npm run build
```

#### 6. Set Up External Cron (Required)

Railway doesn't support native cron jobs. Use one of these options:

**Option A: cron-job.org (Free)**
1. Sign up at [cron-job.org](https://cron-job.org)
2. Create new cron job:
   - URL: `https://your-app.up.railway.app/api/cron/cleanup`
   - Schedule: `0 2 * * *` (daily at 2 AM)
   - Add header: `Authorization: Bearer <your-CRON_SECRET>`

**Option B: GitHub Actions**
Create `.github/workflows/cleanup.yml`:
```yaml
name: Cleanup Expired Assessments

on:
  schedule:
    - cron: '0 2 * * *'  # Daily at 2 AM UTC
  workflow_dispatch:  # Allow manual trigger

jobs:
  cleanup:
    runs-on: ubuntu-latest
    steps:
      - name: Call cleanup endpoint
        run: |
          curl -X GET "${{ secrets.APP_URL }}/api/cron/cleanup" \
            -H "Authorization: Bearer ${{ secrets.CRON_SECRET }}"
```

Add secrets in GitHub repo settings:
- `APP_URL`: Your Railway URL
- `CRON_SECRET`: Your cron secret

#### 7. Deploy

Push to your repository and Railway will auto-deploy.

---

## Render

Render provides free tier with Postgres support.

### Steps

#### 1. Create Render Account

Sign up at [render.com](https://render.com)

#### 2. Create PostgreSQL Database

1. New → PostgreSQL
2. Choose free tier
3. Note the **Internal Database URL**

#### 3. Create Web Service

1. New → Web Service
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npm start`

#### 4. Environment Variables

Add in Render dashboard:

```env
DATABASE_URL=<internal-postgres-url-from-step-2>
CRON_SECRET=<generate-random-secret>
NODE_ENV=production
```

#### 5. Run Migrations

**Option 1: Render Shell**
1. Go to your web service
2. Click "Shell" tab
3. Run: `npx prisma db push`

**Option 2: Add migration step**
Create `render-build.sh`:
```bash
#!/usr/bin/env bash
npm install
npx prisma generate
npx prisma db push
npm run build
```

Update Build Command: `./render-build.sh`

#### 6. Set Up Cron Job

Render supports native cron jobs:

1. New → Cron Job
2. Configure:
   - **Command**: `curl -X GET "$APP_URL/api/cron/cleanup" -H "Authorization: Bearer $CRON_SECRET"`
   - **Schedule**: `0 2 * * *`

---

## Docker / Self-Hosted

Deploy anywhere that supports Docker.

### Dockerfile

Create `Dockerfile` in project root:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build Next.js app
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### Update next.config.ts

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone', // Add this for Docker
};

export default nextConfig;
```

### Docker Compose (with Postgres)

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: personality
      POSTGRES_PASSWORD: changeme
      POSTGRES_DB: personality_db
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://personality:changeme@db:5432/personality_db
      CRON_SECRET: ${CRON_SECRET}
    depends_on:
      - db

volumes:
  postgres_data:
```

### Deploy

```bash
# Build and run
docker-compose up -d

# Run migrations
docker-compose exec app npx prisma db push

# View logs
docker-compose logs -f app
```

### Set Up Cron (Self-Hosted)

Add to your server's crontab:

```bash
# Edit crontab
crontab -e

# Add this line (runs daily at 2 AM)
0 2 * * * curl -X GET "http://localhost:3000/api/cron/cleanup" -H "Authorization: Bearer YOUR_CRON_SECRET"
```

---

## Post-Deployment Setup

### 1. Verify Deployment

Visit your deployed URL and check:
- ✅ Landing page loads
- ✅ "Start Assessment" creates a new token
- ✅ Assessment questions display
- ✅ Can complete assessment
- ✅ Report generates successfully
- ✅ PDF download works
- ✅ Summary cards download works

### 2. Test Cron Job

**Manual test:**
```bash
curl -X GET "https://your-domain.com/api/cron/cleanup" \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

Expected response:
```json
{
  "success": true,
  "message": "No expired assessments found",
  "deleted": 0
}
```

### 3. Create Test Assessment

1. Complete a full assessment
2. Verify data in database
3. Test "Delete My Data" button
4. Confirm data is removed

### 4. Monitor First 24 Hours

- Check application logs for errors
- Monitor database connections
- Verify cron job runs successfully
- Test PDF generation with real data

### 5. Set Up Monitoring (Optional)

**Vercel:**
- Built-in analytics automatically enabled
- Check "Analytics" tab for traffic

**Railway/Render:**
- Use built-in metrics dashboard
- Set up alerts for errors

**Self-Hosted:**
- Use PM2 for process management
- Set up log aggregation (Loki, etc.)

### 6. Database Backups

**Vercel Postgres:**
- Automatic backups included
- Export: `vercel postgres dump <database-name>`

**Railway:**
- Automatic backups on paid plans
- Manual: Use Railway CLI or pg_dump

**Self-Hosted:**
```bash
# Daily backup script
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql
```

---

## Troubleshooting

### Build Errors

**"Prisma Client not generated"**
```bash
# Add to build command
npx prisma generate && npm run build
```

**"DATABASE_URL environment variable not found"**
- Verify DATABASE_URL is set in platform
- Check for typos in variable name

### Runtime Errors

**"Cannot connect to database"**
- Verify DATABASE_URL format
- Check database is running
- Ensure connection limits not exceeded

**"PDF generation fails"**
- Check server memory (increase if needed)
- Verify @react-pdf/renderer is installed
- Check for missing fonts

### Cron Job Issues

**Cron doesn't run:**
- Verify cron schedule syntax
- Check platform supports cron (Railway doesn't)
- Test endpoint manually first

**"Unauthorized" error:**
- Verify CRON_SECRET matches in request header
- Check Authorization header format: `Bearer <secret>`

---

## Environment-Specific Notes

### Vercel
- ✅ Best for: Ease of use, automatic cron
- 💰 Free tier: 100GB bandwidth/month
- ⚠️ Serverless functions (10s timeout on free tier)

### Railway
- ✅ Best for: Full control, Docker support
- 💰 Free tier: $5 credit/month
- ⚠️ Requires external cron service

### Render
- ✅ Best for: Free Postgres + cron
- 💰 Free tier: 750 hours/month
- ⚠️ Slower cold starts on free tier

### Self-Hosted
- ✅ Best for: Full control, no limits
- 💰 Cost: Server costs
- ⚠️ Requires DevOps knowledge

---

## Security Checklist

- [ ] CRON_SECRET is set and strong (32+ characters)
- [ ] DATABASE_URL uses SSL in production
- [ ] Environment variables are not committed to Git
- [ ] Database has proper access controls
- [ ] Application uses HTTPS
- [ ] Rate limiting configured (optional)

---

## Scaling Considerations

### Database
- Start with Postgres basic tier
- Monitor connection pool usage
- Add connection pooling (PgBouncer) if needed
- Scale vertically before horizontally

### Application
- Vercel: Auto-scales serverless functions
- Railway/Render: Manually scale instances
- Monitor memory usage (PDF generation is memory-intensive)

### Storage
- Assessments auto-delete after 90 days
- Monitor database size growth
- Plan for ~1-2KB per assessment response

---

## Support

If you encounter issues:
1. Check application logs first
2. Review this guide's troubleshooting section
3. Search existing GitHub issues
4. Create new issue with:
   - Platform (Vercel/Railway/etc.)
   - Error messages
   - Steps to reproduce

---

**Happy deploying! 🚀**
