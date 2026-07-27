# Eli Mishriki — Systems Engineering Portfolio

A focused professional portfolio for Eli Mishriki, presenting infrastructure,
automation, applied AI, technical experience, and community leadership.

## Development

```bash
pnpm install
pnpm dev
```

The application uses Next.js App Router, React, TypeScript, Tailwind CSS, and a
small client-side intersection observer for progressive motion.

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm build
```

The public resume is generated from `scripts/generate_resume.py`:

```bash
pnpm resume
```

The generated PDF is written to `output/pdf/eli-mishriki-resume.pdf` and copied
to `public/eli-mishriki-resume.pdf` for the website.
