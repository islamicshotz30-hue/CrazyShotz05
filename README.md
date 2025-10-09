# CrazyShotzSquad — Full project (starter)

This is a starter Next.js project for **CrazyShotzSquad**: a colorful community site where users sign in (Google/GitHub) and post poems, stories, and notes.

## What is included
- Next.js + React
- NextAuth for Google & GitHub sign-in
- Tailwind CSS for styling
- Framer Motion (installed) for animation (not used heavily)
- A simple posts UI (client-side only, stored in memory — replace with DB later)

## How to run locally (FREE)
1. Install dependencies:
   ```
   npm install
   ```
2. Create `.env.local` from `.env.example` and fill the values (get Client IDs from Google/GitHub).
3. Run the dev server:
   ```
   npm run dev
   ```
4. Open http://localhost:3000

## Telegram login
Telegram uses the **Telegram Login Widget**. This starter includes a `telegram-instructions` page and notes in README.

Basic steps:
- Create a bot via @BotFather and get the BOT_TOKEN.
- Use the Telegram widget on your site (see instructions online) and POST the returned auth data to your server.
- Verify the data using the bot token (check Telegram docs for server-side verification).

> NOTE: Telegram login requires additional verification code on the server. I did not implement server-side Telegram verification in this starter to keep things simple — see the Telegram docs:
> https://core.telegram.org/widgets/login

## Deploying for free
Use Vercel (https://vercel.com). Push repo and connect; set environment variables in Vercel dashboard.

## Environment variables (.env.local)
Create a `.env.local` file at project root:

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=any_long_random_string_here

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# For Telegram (optional)
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_BOT_USERNAME=@your_bot_username
```

## Next steps I can do for you (free)
- Add database (SQLite / Supabase) to persist posts.
- Implement full Telegram login verification endpoint.
- Deploy to Vercel and help configure env vars.

Enjoy! — reply and I can implement any next step.
