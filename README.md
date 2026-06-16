# Flex

AI Job Application Command Centre for students and graduates.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

If a terminal was already open before Node.js was installed, restart that terminal so `node` and `npm` are available on PATH.

## Optional UI setup commands

```bash
npm install lucide-react
npx shadcn@latest init
```

## AI backend

Copy `.env.local.example` to `.env.local` and add your key:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

The backend route lives at `app/api/ai/route.js`.
