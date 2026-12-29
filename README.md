# Launch Local AI Marketing Agency OS

Full automated marketing agency platform built for JimmyWalkins / Launch Local 661.

## Features
- Lead generator integration (sample data; connect your webhook/CSV/Google Maps scraper)
- Auto cold contact / responder via SMS (Twilio) and Email (SendGrid) — **compliance first**
- Automated AI agent for asset previews (logos, website mockups, ad creatives)
- Once lead converts to paid: Autopilot website build & deploy (Next.js → Vercel), Google Ads + Facebook Ads launch, Local SEO optimization

## Stack
- Frontend: Next.js 16 + Tailwind (this dashboard)
- Backend agents: Python stubs in existing repos or serverless
- Comms: Twilio + SendGrid
- Deploy: Vercel
- AI: Grok / OpenAI for agents + image gen

## Quick Start
```bash
cd marketing-agency-dashboard
npm install
npm run dev
```

## Production Integration
1. Add real lead source webhook
2. Wire Twilio/SendGrid with consent checks
3. On paid (Stripe webhook) → trigger website template deploy, Ads API campaigns, SEO tasks (GBP, citations)
4. Use n8n or custom agents for orchestration

## Important Legal Note
Unsolicited cold SMS is illegal under TCPA without prior express written consent. Cold email has CAN-SPAM requirements. Use only opt-in or existing customer lists. This system enforces consent flags.

Built to scale Launch Local’s local service business marketing.
