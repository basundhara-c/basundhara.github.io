# Basundara Portfolio

A compact portfolio for `basundhara.dev` (hosted on Vercel), built with Next.js App Router,
Tailwind CSS, and shadcn/ui.

Site content (timeline, talks, writing, publications) lives in
`src/lib/portfolio-data.ts`. Talks and writing link to the original sources.

## Development

```bash
bun install
bun run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
bun run build
```

The project is configured for static export so it can be deployed from the
generated `out/` directory.
