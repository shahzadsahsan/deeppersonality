# Quick Start Guide

Get the Deep Personality Assessment running locally in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

## Installation Steps

### 1. Clone & Install
```bash
cd deep-personality-app
npm install
```

### 2. Set Up Database
```bash
# Environment is already configured in .env
# Initialize SQLite database
npx prisma generate
npx prisma db push
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## Testing the Flow

### Complete an Assessment

1. Click **"Start Assessment"** on landing page
2. Fill in optional intake form (name, pronouns, age)
3. Complete ~180-220 questions across 12 modules (~40 minutes)
   - Personality
   - Attachment
   - Emotion Regulation
   - Communication
   - Coping
   - Love Style
   - Values
   - Cognitive Patterns
   - Affect
   - Work Style
   - Wellbeing
   - Warmup
4. Click **"Submit Assessment"**
5. View results dashboard

### Download Exports

**On Results Dashboard:**
- Click **"View Full Report"** → **"Download PDF Report"**
- Click **"Download Summary Cards"**

**On Report Page:**
- Click **"Download PDF Report"**
- Click **"Download Summary Cards"**

### Test Data Deletion

1. On results page, scroll to **"Delete My Data"**
2. Click **"Delete My Data"** → Confirm
3. You'll be redirected to home page
4. Data is permanently removed

---

## Project Structure (Quick Reference)

```
src/
├── app/                        # Pages & API routes
│   ├── page.tsx               # Landing page
│   ├── assessment/
│   │   ├── start/             # Intake form
│   │   └── [token]/           # Assessment & results
│   └── api/
│       ├── export/            # PDF & cards
│       └── cron/              # Auto-delete
├── components/                # UI components
└── lib/                       # Core logic
    ├── constructs/            # 180-220 assessment items
    ├── scoring/               # Scoring engine
    ├── report/                # Report templates
    └── pdf/                   # PDF generation
```

---

## Common Tasks

### View Database
```bash
npx prisma studio
```
Opens GUI at http://localhost:5555

### Reset Database
```bash
rm dev.db
npx prisma db push
```

### Add New Assessment Items
1. Edit `src/lib/constructs/items/<module>.ts`
2. Add item following existing structure:
```typescript
{
  id: 'unique-id',
  text: 'Your question here',
  construct: 'constructName',
  reverse: false,
}
```
3. Restart dev server

### Modify Report Templates
Edit files in `src/lib/report/templates/`

### Test Cron Job Locally
```bash
curl http://localhost:3000/api/cron/cleanup
```

---

## Environment Variables

Already configured in `.env`:
```env
DATABASE_URL="file:./dev.db"
# CRON_SECRET not needed for local dev
```

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Prisma Errors
```bash
# Regenerate Prisma client
npx prisma generate

# Reset database
rm dev.db
npx prisma db push
```

### Build Errors
```bash
# Clean .next folder
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## Development Tips

### Hot Reload
Next.js automatically reloads when you edit:
- Pages (`src/app/**/*.tsx`)
- Components (`src/components/**/*.tsx`)
- Server actions (`src/lib/actions/**/*.ts`)

### TypeScript
- Types are in `src/lib/types/assessment.ts`
- Zod schemas in `src/lib/validation/schemas.ts`

### Styling
- Tailwind CSS configured
- Add custom colors in `tailwind.config.ts`
- Component styles in `src/components/ui/`

### Database Changes
After modifying `prisma/schema.prisma`:
```bash
npx prisma db push
npx prisma generate
```

---

## Next Steps

1. ✅ **Run locally** (you're here)
2. 📝 **Review code** - Explore `src/lib/` for core logic
3. 🧪 **Complete test assessment** - Experience full flow
4. 🚀 **Deploy** - See `DEPLOYMENT.md`

---

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npx prisma studio` | Open database GUI |
| `npx prisma db push` | Sync database schema |
| `npm test` | Run tests (not yet implemented) |

---

## Need Help?

- 📖 **README.md** - Full documentation
- 🚀 **DEPLOYMENT.md** - Deployment guides
- 📊 **PROJECT_STATUS.md** - Project overview
- 💬 **GitHub Issues** - Report bugs or ask questions

---

**Happy coding! 🎉**
