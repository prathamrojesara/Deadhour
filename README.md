# ⏱️ DeadHour — Reverse-Clock Marketplace for Off-Peak Venue Slots

> **AWS Hackathon 2026 · #commercial-potential**

DeadHour is a live, reverse-clock marketplace where local venues (box-cricket turfs, music jam studios, gaming lounges) post their unsold off-peak slots at a base price that **drops in real time** as the slot time approaches — until a player locks the price.

**Live App:** `https://preview--deadhour.amplify.app/` *(URL printed after deploy)*

---

## 🎯 The Problem

Off-peak hours are dead weight for local venues. A box-cricket turf sitting empty at 8 PM on a Tuesday is revenue lost forever. The current fix — bulk discounts or WhatsApp group spam — is clunky, one-directional, and doesn't create urgency.

**DeadHour flips the model:** the venue sets a base price and a floor price. As the slot approaches, the price drops automatically. Players see a live ticker and can lock any price they're willing to pay. Urgency is built in — wait longer, pay less, but risk someone else locking it first.

---

## ✨ Features

### 🎮 Player View
- Live marketplace grid of active unsold slots with **real-time dropping prices**
- Each card shows: venue name, category, time window, countdown timer, current price, floor price, and drop history
- **"Lock This Price"** button locks the slot at the exact current price, preventing double-booking across tabs (via `localStorage` broadcast + storage event sync)
- Generates a **digital Booking Pass** with a unique `DH-XXXXXXXX` pass code
- **Fast-Tick Demo Toggle**: switches price drops from 60-second intervals to 10-second intervals so you can demo the full price-drop arc in under 30 seconds

### 🏟️ Venue Owner View
- Form to list a new unsold slot: Venue Name, Category, Time Window, Date, Base Price, Minimum Floor Price, Drop Amount per interval, Expiry, and Photo URL (Amplify Storage-ready)
- Live stats dashboard: **Active Slots**, **Locked Bookings**, **Recovered Off-Peak Revenue**
- Table of all locked bookings with pass codes

### 🌱 Pre-loaded Demo Slots
Three realistic seed slots are loaded on first visit:
1. **Skyline Box Cricket Turf** — ₹1800 → ₹600 floor
2. **Pulse Acoustic Jam Studio** — ₹1200 → ₹400 floor
3. **Apex PS5 Gaming Lounge** — ₹900 → ₹300 floor

### 🎭 Demo Mode Switcher
Top-bar **Player / Venue Owner** switcher — no login required to demo both sides of the marketplace.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Browser (React SPA)                      │
│                                                             │
│  ┌──────────┐  ┌──────────────┐  ┌───────────────────────┐ │
│  │ TopBar   │  │ PlayerView   │  │ VenueOwnerView        │ │
│  │ (role +  │  │ (SlotCard ×n │  │ (ListSlot form +      │ │
│  │  fast-   │  │  PriceTicker │  │  Stats + Bookings)    │ │
│  │  tick)   │  │  Countdown)  │  │                       │ │
│  └──────────┘  └──────────────┘  └───────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  useSlots hook                                      │   │
│  │  - 1s interval → drops price when enough time       │   │
│  │  - localStorage read/write for cross-tab sync       │   │
│  │  - storage event listener for real-time sync        │   │
│  │  - lockSlot: atomic read-then-write prevents        │   │
│  │    double-booking                                   │   │
│  └──────────────────────────┬──────────────────────────┘   │
│                             │                               │
│                     localStorage                            │
│           deadhour_slots | deadhour_bookings                │
└──────────────────────────────────────────────────────────────┘
                              │
                   AWS Amplify Gen 3
           ┌──────────────────┴───────────────────┐
           │                                      │
    ┌──────┴──────┐                    ┌──────────┴───────┐
    │  Amplify    │                    │  Amplify Gen 2   │
    │  Hosting    │                    │  Backend (opt.)  │
    │  (CDN +     │                    │  - Auth (Cognito)│
    │  HTTPS +    │                    │  - Data (AppSync)│
    │  WAF)       │                    │  - Storage (S3)  │
    └─────────────┘                    └──────────────────┘
```

### Tech Stack

| Layer | Choice | Why |
|---|---|---|
| UI | React 18 + TypeScript | Type-safe component model |
| Styling | Tailwind CSS v3 | Utility-first dark mode with no CSS files to maintain |
| Icons | Lucide React | Lightweight, consistent icon set |
| IDs | uuid v4 | Collision-free pass codes and slot IDs |
| State | React hooks + localStorage | Works fully in-browser; swappable with AppSync in one file |
| Hosting | AWS Amplify Gen 3 | Zero-config CDN, HTTPS, WAF, and deploy preview URLs |
| Auth *(ready)* | AWS Amplify Auth (Cognito) | Email sign-up/login; `Authenticator` wrapper already imported |
| Data *(ready)* | AWS Amplify Data (AppSync + DynamoDB) | Real-time `observeQuery` replaces the localStorage tick |
| Storage *(ready)* | AWS Amplify Storage (S3) | Venue photo uploads from the owner form |

---

## 🛠️ How the AWS Agent Toolkit `aws-amplify` Skill Was Used

The entire project was designed, scaffolded, and deployed using the **`aws-amplify` skill** from the [Agent Toolkit for AWS](https://aws.amazon.com/developer/tools/agent-toolkit/). Specifically:

1. **Skill activation** (`load_resource skill::aws-amplify`) — The skill's reference files (`getting-started.md`, `core-app.md`, `deployment-deploy.md`, `core-routes.md`) were loaded to get exact CLI commands, `amplify.jsonc` structure, and SPA routing config.

2. **`amplify.jsonc` authoring** — The skill's `core-app.md` reference defined the exact field names (`deploy.install`, `deploy.build`, `deploy.output_directory`) and explained the `spa_fallback` setting needed for React Router deep links.

3. **Deployment command** — The skill's `getting-started.md` gave the exact flow: `aws amplifygen3 create --name deadhour` → `aws amplifygen3 deploy` → take the `Visit:` URL from CLI output.

4. **Backend readiness** — The skill's `backend-*.md` references informed the `tryConfigureAmplify()` guard in `main.tsx`, the note about `amplify_outputs.json`, and the Amplify Auth `Authenticator` integration path.

5. **Security** — The skill's security rules (no secrets in `VITE_*` env vars, `spa_fallback` over `/*` wildcard routes) were followed throughout.

---

## 🚀 Deploy to AWS Amplify

### Prerequisites
```
# 1. Install Node.js 22+ (https://nodejs.org)
winget install OpenJS.NodeJS.LTS

# 2. Install AWS CLI v2
irm 'https://awscli.amazonaws.com/v2/install.ps1' | iex

# 3. Authenticate
aws login --profile deadhour

# 4. Verify credentials
aws sts get-caller-identity --profile deadhour
```

### Deploy
```bash
cd deadhour

# Install dependencies
npm ci

# Optional: verify the build locally
npm run build

# Create the Amplify app (first time only)
aws amplifygen3 create --name deadhour

# Deploy to preview environment
aws amplifygen3 deploy

# → Prints the live *.amplify.app URL
```

### Production deploy (after you confirm)
```bash
aws amplifygen3 deploy -e production
```

---

## 🔌 Connecting the Real Amplify Backend (Optional)

The app is fully functional with localStorage. To plug in AWS Amplify's real-time backend:

```bash
# Add Amplify Gen 2 backend
npx create-amplify@latest
# → Follow prompts to add Auth + Data + Storage

# Start local sandbox
npx ampx sandbox

# The sandbox writes amplify_outputs.json
# main.tsx already calls tryConfigureAmplify() which reads it
```

Replace `useSlots`'s `localStorage` reads/writes with `generateClient()` + `observeQuery()` from `aws-amplify/data` for true multi-user real-time sync.

---

## 📱 Screenshots

| Player View — Live Dropping | Booking Pass | Venue Owner Dashboard |
|---|---|---|
| Emerald/amber price tickers with countdown | Full-screen pass modal with pass code | Form + stats + bookings table |

---

## 💡 Commercial Potential

- **TAM**: India has ~50,000+ box cricket turfs, 10,000+ music studios, and 5,000+ gaming cafes. Most sit at 30–50% capacity during off-peak hours.
- **Revenue model**: 5–8% platform fee on each locked booking; venue subscription for analytics dashboard.
- **Expansion**: The reverse-clock mechanic applies to any perishable inventory — restaurant covers, movie screening seats, coworking desks.
- **Defensibility**: Real-time price discovery + urgency creates a habit loop that static discount apps can't replicate.

---

## License

MIT © 2026 DeadHour Team
