# Photo Reality Puzzler

A "Lens Folding" spatial puzzler where you reveal hidden truths by capturing moments through a magical camera lens.

## Live Demo

**https://photo-reality-puzzler.vercel.app**

## Game Mechanics

- **Move** your photographer character using WASD or arrow keys
- **Capture zones** by dragging your lens overlay onto glowing areas
- **Develop panels** at strategic locations to create bridges
- **Reach the exit** in the fewest moves possible

## Features

- 25 handcrafted levels across 5 worlds
- Daily challenges with archive access for Pro users
- Anonymous-first gameplay (localStorage progress)
- Cloud sync when you create an account
- Share replays with friends
- Pro subscription and Lifetime purchase options

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **3D Engine**: Three.js via React Three Fiber (@react-three/fiber, @react-three/drei)
- **State**: Zustand
- **Auth & Database**: Supabase
- **Payments**: Stripe (Checkout, Customer Portal, Webhooks)
- **Hosting**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (optional for local dev)
- Stripe account (optional for local dev)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/photo-reality-puzzler.git
cd photo-reality-puzzler

# Install dependencies
npm install --legacy-peer-deps

# Copy environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file:

```env
# Supabase (optional - game works without it)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe (optional - upgrade features require it)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_LIFETIME_PRICE_ID=price_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to play.

### Build

```bash
npm run build
```

## Database Setup (Supabase)

Run the migrations in order:

```bash
# From your Supabase dashboard SQL editor:
# 1. Run supabase/migrations/001_schema.sql
# 2. Run supabase/migrations/002_rls.sql
```

Or use the Supabase CLI:

```bash
supabase db push
```

### Seed Levels

```bash
npx ts-node scripts/seed.ts
```

## Stripe Setup

1. Create products in Stripe Dashboard:
   - **Pro Monthly** - Recurring subscription
   - **Lifetime Access** - One-time payment

2. Add price IDs to environment variables

3. Set up webhook endpoint:
   - URL: `https://your-domain.com/api/stripe/webhook`
   - Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

4. Add `app_name: photo-reality-puzzler` to product metadata

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── daily/         # Daily challenge endpoint
│   │   ├── progress/      # Progress sync
│   │   ├── replay/        # Share replay
│   │   └── stripe/        # Stripe checkout, portal, webhook
│   ├── account/           # Account page
│   ├── daily/             # Daily challenge page
│   ├── levels/            # Level selection
│   ├── play/              # Main game page
│   ├── share/[code]/      # Shared replay viewer
│   └── upgrade/           # Pricing page
├── components/
│   ├── game/              # 3D game components (R3F)
│   └── ui/                # UI components
├── data/
│   └── levels.ts          # 25 level configurations
├── lib/
│   ├── stripe.ts          # Stripe client/server
│   └── supabase/          # Supabase client/server
├── store/
│   ├── authStore.ts       # Auth state
│   └── gameStore.ts       # Game state
└── types/
    └── game.ts            # TypeScript types
```

## License

MIT
