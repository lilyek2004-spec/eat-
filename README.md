# EAT! — your own copy

Files:
- index.html — the app
- api/claude.js — a small server that talks to the Claude API (your key stays on the server)
- manifest.webmanifest, icon-192.png, icon-512.png, apple-touch-icon.png — home-screen icon

Settings on Vercel (Project → Settings → Environment Variables):
- ANTHROPIC_API_KEY = your key from console.anthropic.com
- APP_PASSCODE = any password; the app asks for it once on each device
