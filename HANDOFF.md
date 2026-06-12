# Handoff to Codex

**Session ended**: Haiku 4.5 reached token limit at commit 555c91e
**App Status**: MVP ready, all core infrastructure complete
**Next Step**: Continue building remaining features

## What's Done

The EMDR BLS app is now a fully functional therapy tool with:
- ✅ Complete BLS engine (animation + audio)
- ✅ Supabase database integration
- ✅ 8+ API endpoints for CRUD
- ✅ Dashboard with client/session management
- ✅ Single & two-device session modes
- ✅ Real-time Realtime sync for two-device
- ✅ Professional UI with Tailwind v4

**See BUILD_STATUS.md for detailed completion list**

## To Continue

Pick from this priority list (easiest to hardest):

### 🟢 Easy Wins (1-2 hours each)
1. **Session detail page** → Show session info, events list
2. **SUD graph component** → Recharts line chart from session_events
3. **Therapist notes display** → Show notes from TherapistControlPanel
4. **Landing page CTA** → Link to /dashboard/sessions/new

### 🟡 Medium (2-4 hours each)
1. **Clerk auth wiring** → Replace 'demo-therapist' stub with real user_id
2. **Session playback** → Reconstruct BLS state from session_events[].payload
3. **Vercel Blob upload** → Media library upload to blob storage
4. **Session export** → PDF/CSV download of session summary

### 🔴 Advanced (4+ hours each)
1. **Session recording** → Full event history with timestamps
2. **Advanced analytics** → Charts, trend analysis, client progress
3. **Webhook handlers** → Clerk webhooks for user creation
4. **Mobile app** → React Native or web PWA

## Git Status

```
branch: main
commits since start: 15 commits
deployed: https://emdr-bls.vercel.app
repo: https://github.com/PabloPratt/emdr-bls
```

**Recent commits:**
```
555c91e docs: add comprehensive build status and progress tracking
a4d8193 docs: update README with Supabase setup and architecture
0a28186 feat: wire up client editing to Supabase
710990e feat: wire up client creation to Supabase
85e3ab6 feat: integrate clients list with real API data fetching
```

## Key Dependencies to Know

```json
{
  "@supabase/supabase-js": "^2.x",
  "recharts": "^2.x",  // for SUD graph
  "@clerk/nextjs": "^7.x",  // auth (partially integrated)
  "nanoid": "^4.x",  // session codes
  "date-fns": "^2.x",  // formatting
  "next": "^16.x",  // App Router
  "tailwindcss": "^4.x"  // dark-only design
}
```

## Env Setup for Testing

```bash
# .env.local must have:
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx

# Optional:
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=xxx
CLERK_SECRET_KEY=xxx
NEXT_PUBLIC_VERCEL_BLOB_URL=xxx
```

## Critical Files to Know

**Hot spots** (likely to edit):
- `app/session/[sessionId]/single/page.tsx` → Add session summary
- `app/dashboard/sessions/[sessionId]/page.tsx` → Create this (missing!)
- `components/session/TherapistControlPanel.tsx` → Add note persistence
- `hooks/useRealtimeSession.ts` → Expand event tracking

**Don't touch** (working):
- `hooks/useBLSEngine.ts` → RAF loop (took many iterations to get right)
- `lib/bls-engine.ts` → Math is correct
- `components/bls/*` → All 4 visual modes solid

## Testing the App

```bash
npm run dev

# Test BLS engine
open http://localhost:3000/test-bls

# Create a session
open http://localhost:3000/dashboard/sessions/new

# Test two-device (need two windows)
# Window 1: /session/[id]/control?code=XXXXX
# Window 2: /session/[id]/display?code=XXXXX
```

## User Notes

- User wants autonomous coding (no permission requests)
- User's mother is the clinical advisor
- Existing BLS apps are inferior; this is meant to undercut them on price
- User prefers plain-language code explanations
- Focus on clinical accuracy + UX polish

## Deployment

Auto-deploys on git push to main. To test before pushing:
```bash
vercel
# adds preview URL
```

To force production deploy:
```bash
vercel --prod
```

## Final Notes

This is a real app for real therapy use. Every feature should consider:
- ✅ Therapist workflow (speed of session setup)
- ✅ Client experience (clean, calming UI)
- ✅ Clinical accuracy (timing precision, no surprises)
- ✅ HIPAA readiness (careful with user data)

Good luck! The foundation is solid.
