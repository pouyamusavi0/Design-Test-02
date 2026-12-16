# MAISON VÉRA

A single-page Autumn / Winter 2026 editorial for a fictional fashion house. Built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

Use Node.js 22 or newer and npm. From this directory in PowerShell, run

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [localhost on port 3000](http://localhost:3000). 

## Validation and release

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

The build produces a static site in `out/`. Serve that directory at the root of your host. Rebuild after changing environment variables.

- Set `NEXT_PUBLIC_CONTACT_EMAIL` to a working mailbox before launch. The default `studio@maisonvera.example` is a placeholder for the mailto links.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin, including the scheme. The default uses the reserved .example domain for preview tags.
- Confirm publication rights for the nine supplied WebPs. Next.js serves them unchanged. All type is self-hosted through Fontsource.
- The item data lives in `app/collection.ts`. Saved selections stay in the visitor’s browser. There is no checkout or account service.
- The only design kit assets are the motion layer and two section modules from Design Taste Frontend, in `public/assets`.