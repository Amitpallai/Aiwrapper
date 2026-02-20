# AI Wrapper SaaS Starter (Next.js 14)

Production-ready starter architecture for an AI wrapper SaaS with auth, model management, billing, chat APIs, admin controls, and secure infra integrations.

## Included foundations

- Next.js App Router + TypeScript + Tailwind
- NextAuth (Google OAuth) with role-based session extensions
- Prisma schema for users, models, purchases, subscriptions, chats, messages, usage, settings, transactions
- Stripe webhook endpoint for purchase recording
- Upstash sliding-window rate limiting for chat API
- Cloudinary signed upload endpoint
- Middleware route protection for dashboard/admin
- Zod-based env validation scaffold

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env values:
   ```bash
   cp .env.example .env
   ```
3. Generate Prisma client:
   ```bash
   npx prisma generate
   ```
4. Run dev server:
   ```bash
   npm run dev
   ```

## Notes

This scaffold intentionally focuses on secure architecture and extensible services. You can now implement model provider adapters, streaming LLM integrations, usage metering, richer dashboards, and tests on top of this baseline.
