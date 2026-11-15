This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Credits and Dev Testing

Bookings consume service credits (2 credits per booking). If you are testing locally and don’t have credits, enable free booking in development:

```bash
# .env (local development)
ALLOW_DEV_FREE_BOOKING=true

# Alternatively for client-side visibility
NEXT_PUBLIC_ALLOW_DEV_FREE_BOOKING=true
```

With the flag enabled, credit checks and deductions are bypassed so you can create bookings without purchasing credits. Do not use this flag in production.

To test credit flows, purchase credits via the Pricing page (`/pricing`) or set up subscriptions as needed.

## Video Sessions (Vonage) in Development

This app uses Vonage Video API. In development, you can bypass real session creation and tokens:

```bash
# .env (local development)
ALLOW_DEV_FAKE_VIDEO_SESSIONS=true
NEXT_PUBLIC_ALLOW_DEV_FAKE_VIDEO_SESSIONS=true
```

When enabled, bookings will use a fake session ID and token for local testing. For real sessions, provide valid Vonage credentials:

```bash
NEXT_PUBLIC_VONAGE_APPLICATION_ID=your-app-id
VONAGE_PRIVATE_KEY=/absolute/or/relative/path/to/private.key   # or paste PEM content directly
```

Notes:
- If pasting PEM content into `.env`, keep the `-----BEGIN PRIVATE KEY-----` block and replace literal `\n` with actual newlines or use escaped newlines; the app normalizes `\n` to real newlines.
- If you provide a file path, the app reads the file at runtime.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
