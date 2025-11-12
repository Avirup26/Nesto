# Nesto - Multi-Tenant Marketplace Platform

A production-ready marketplace web application for education and residential communities.

## Tech Stack

- Next.js 14, React 19, TypeScript
- Tailwind CSS v4, shadcn/ui
- Supabase (PostgreSQL + Auth)
- Stripe Connect
- OpenAI, Resend

## Setup

1. Install dependencies:
   npm install --legacy-peer-deps

2. Copy .env.local.example to .env.local and add your API keys

3. Set up Supabase database (see SUPABASE_SETUP.md)

4. Run dev server:
   npm run dev

## Tenants

Educational: UTA, UTD, UNT, TCC, DCC
Housing: The Arlie, Campus Edge, Centennial Court, Meadow Run
