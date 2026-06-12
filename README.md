# EMDR BLS - Clinical Bilateral Stimulation System

A professional-grade EMDR (Eye Movement Desensitization and Reprocessing) bilateral stimulation web application designed for licensed therapists.

**Live:** https://emdr-bls.vercel.app | **Repo:** https://github.com/PabloPratt/emdr-bls

## Features

- **Real-Time BLS Control**: 4 visual modes + stereo audio (0.5–3.0 Hz configurable)
- **Client Management**: Pediatric/adult profiles, session history, clinical notes
- **Session Modes**: Single-device split-screen + two-device therapist-client sync
- **Media Library**: Age-appropriate happy images, triggering content, custom uploads
- **Progress Tracking**: SUD ratings, session notes, visual summaries

## Quick Start

```bash
git clone https://github.com/PabloPratt/emdr-bls.git
cd emdr-bls
npm install
npm run dev
```

Open http://localhost:3000

### Environment Setup

1. Create `.env.local`:
```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
CLERK_SECRET_KEY=...
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

2. Set up Supabase:
   - Create a Supabase project
   - Run `supabase-schema.sql` in the SQL editor

## Tech Stack

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4
- Supabase + Clerk auth
- Web Audio API (bilateral tones)
- Vercel deployment

## Project Structure

```
app/dashboard/     → Client & session management
app/session/       → Active BLS sessions
components/bls/    → BLS engine & visual modes
hooks/             → useBLSEngine, useAudioEngine
lib/               → Utilities, types, Supabase setup
```

## Clinical Use

EMDR-BLS assists licensed mental health professionals (LCSW, LPC, psychologist, psychiatrist) in delivering EMDR therapy. Users should be trained in EMDR protocols before using this tool.

## Development

- `/test-bls` — Test the BLS engine directly
- `/dashboard` — Therapist control center
- Run tests: `npm test` (coming soon)

## Getting Started with Supabase

1. Create a Supabase project at https://supabase.com
2. Run the SQL schema: `supabase-schema.sql` in the SQL editor
3. Set up environment variables in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```
4. Enable Realtime for: `sessions`, `session_events`, `media_assets`
5. Configure RLS policies (see schema file)

## Current Features

✅ **Fully Integrated:**
- Client CRUD (create, list, view, edit)
- Session creation wizard with protocol selection
- Single-device split-screen mode
- Two-device therapist control + client display
- Real-time BLS engine with 4 visual modes
- Therapist control panel with speed/mode/audio controls
- Sessions list with real data
- Protocols list
- Media library browser

## Architecture

```
Core Loop (RAF-based):
BLSEngine → useBLSEngine hook → RAF animation frame
              ↓
         Position calculated via easing
         Side state triggers audio/rerender
         
Client Display:
useRealtimeSession → Supabase broadcast channel
                  → Updates config on every change
                  → 50-200ms latency

Therapist Control:
TherapistControlPanel → updateConfig/updateStatus
                     → Broadcast via Realtime
                     → Client display updates live
```

## Next Steps

- [ ] Session summary with SUD graph
- [ ] Session recording/playback
- [ ] Custom protocol creation
- [ ] Advanced analytics
- [ ] Clerk authentication integration
- [ ] Webhook handlers for events
- [ ] Media asset storage with Vercel Blob
- [ ] Two-device session persistence

## Deployment

Auto-deploys to Vercel on push to main. Manual deploy:
```bash
vercel --prod
```

## Development

Start dev server:
```bash
npm run dev
```

Test BLS engine:
```
Navigate to http://localhost:3000/test-bls
```

## License

MIT
