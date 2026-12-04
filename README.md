# Chef Booking Platform

> Where every craving meets a master chef — discover trusted chefs, book a private video consultation, and turn everyday cooking into an unforgettable experience.

## Live Demo
Run development server: `npm run dev`
- [Visit Chef-Services](https://chefservice.vercel.app/)
https://chefservice.vercel.app/

## Description

Chef Booking Platform is a role-based web application that connects customers with verified chefs. Customers discover chefs by Indian state, view chef profiles, and book one-on-one video consultations using credits. Chefs manage their profile, availability, appointments, session notes, and earnings. Administrators review chef verification requests and process payout requests.

Each booking costs 2 credits. Credits are allocated monthly from Clerk subscription plans (Standard: 10 credits, Premium: 24 credits) and are transferred from the customer to the chef when a booking is made. Video consultations are powered by the Vonage Video API, and all data is stored in PostgreSQL through Prisma.

The application provides three role-based experiences:

- **Customers (USER):** Browse chefs, book and cancel consultations, and track credit balance and history.
- **Chefs (CHEF):** Maintain a profile, set availability, manage appointments and notes, and request payouts from earned credits.
- **Administrators (ADMIN):** Verify chef profiles and review and process payout requests.

## Features

### Accounts and access
- **Authentication** — Clerk sign-in and sign-up for all users.
- **Role-based onboarding** — Choose a role and complete a profile on first sign-in.
- **Route protection** — Signed-in routes are protected by the Clerk proxy; server actions enforce identity, role, and booking-participant checks.

### For customers
- **Chef discovery** — Browse verified chefs by Indian state (or view all chefs) and open each chef's profile details.
- **Booking** — Select an open slot from the chef's availability and schedule a consultation.
- **Credits** — Bookings cost 2 credits; the balance and full transaction history are tracked.
- **Appointment management** — View and cancel bookings (cancellations refund credits).

### For chefs
- **Profile** — Maintain specialty, state, city, experience, and description.
- **Availability** — Set an availability window, which is offered to customers as 30-minute slots for the next 4 days.
- **Appointments** — View scheduled bookings, add session notes, and mark a booking complete after its end time.
- **Earnings and payouts** — Track earnings and request payouts to a PayPal email for administrative processing.

### For administrators
- **Chef verification** — Review pending chefs and approve or reject them.
- **Chef management** — Suspend or reinstate verified chefs.
- **Payout processing** — Review pending payout requests and approve them (credits are deducted from the chef on approval).

### Shared
- **Video consultations** — Vonage Video API sessions power booked calls; a join token is issued to authorized participants, available from 30 minutes before the scheduled time.
- **Credit subscriptions** — Monthly credits are allocated from Clerk subscription plans (Standard: 10 credits, Premium: 24 credits).

## Project structure

```text
app/
  (auth)/                          Authentication route group
    sign-in/[[...sign-in]]/        Clerk sign-in route
    sign-up/[[...sign-up]]/        Clerk sign-up route
  (main)/                          Main application route group
    admin/                         Admin dashboard (pending/verified chefs, payouts)
    booking/                       Customer bookings
    chef/                          Chef dashboard (availability, bookings, earnings, verification)
    chefs/
      page.jsx                     Discover chefs by state
      [specialty]/                 Chef list for a state (or all chefs)
        [id]/                      Chef profile and booking flow
    onboarding/                    Role and profile onboarding
    pricing/                       Credit plan information
    video-call/                    Video call page and interface
  layout.js                        Root layout
  page.js                          Landing page
  globals.css                      Global styles
actions/                           Server actions
  admin.js                         Chef verification and payout approval
  booking.js                       Booking, video sessions, and available slots
  chef.js                          Availability, appointments, notes, and cancellation
  chefs-listing.js                 Verified chef listing and chef-by-state queries
  credits.js                       Subscription credit allocation and booking deductions
  onboarding.js                    Role and profile setup
  patient.js                       Customer bookings
  payout.js                        Chef earnings and payout requests
components/                        Shared application and UI components
  ui/                              Reusable UI primitives (button, card, dialog, select, ...)
hooks/                             Reusable React hooks (e.g. use-fetch.js)
lib/
  prisma.js                        Prisma client instance
  generated/prisma/                Generated Prisma client
  checkUser.js                     Current-user helpers
  schema.js                        Zod validation schemas
  data.js                          Feature, testimonial, and specialty data
  india.js                         Indian states list
  utils.js                         Utility helpers
prisma/
  schema.prisma                    Database models and enums
  migrations/                      Database migrations
public/                            Static images and assets (logo, chef images)
proxy.js                           Clerk authentication and protected-route handling (Next.js proxy convention)
```

## High-level architecture

```mermaid
flowchart TD
    User[Customer, Chef, or Admin] --> Web[Next.js App Router]
    Web --> Middleware[Clerk Proxy]
    Web --> Actions[Server Actions]
    Clerk[Clerk Identity and Plans] --> Middleware
    Clerk --> Actions
    Actions --> Prisma[Prisma Client]
    Prisma --> Database[(PostgreSQL)]
    Actions --> Video[Vonage Video API]
```

The application is a Next.js App Router project organised as a set of presentation, authentication, workflow, and persistence layers:

1. **Presentation** — App Router pages and shared UI components under `app/` and `components/`.
2. **Authentication** — Clerk sign-in/sign-up and the protected-route handling in `proxy.js`.
3. **Workflow** — Server actions under `actions/` for onboarding, booking, credits, verification, and payouts.
4. **Persistence** — The Prisma client and PostgreSQL schema under `prisma/`.
