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

The production build exports to `out/` for [the project site](https://pouyamusavi0.github.io/Design-Test-02/). Its URLs expect the directory to be mounted at `/Design-Test-02/`. The development server runs at `/`. Next.js prefixes its generated bundles, and `app/paths.ts` applies the same build-time prefix to files from `public/`.

## Publish with GitHub Pages

1. Open [Settings → Pages](https://github.com/pouyamusavi0/Design-Test-02/settings/pages) and select **GitHub Actions** as the source under **Build and deployment**.
2. For live enquiries, add the repository variable `NEXT_PUBLIC_CONTACT_EMAIL` under **Settings → Secrets and variables → Actions → Variables**. Its value will be public. The fallback `studio@maisonvera.example` is a placeholder.
3. Push the project source, including `.github/workflows/deploy.yml`, to `main`. The workflow installs locked dependencies, runs ESLint, builds and deploys `out/`. Leave the generated directory untracked.
4. Check [the deployment run](https://github.com/pouyamusavi0/Design-Test-02/actions/workflows/deploy.yml) and open the site URL from the successful deployment. Subsequent pushes to `main` redeploy automatically. To rebuild after changing a variable, select **Run workflow** on `main`.

The production metadata defaults to the GitHub Pages origin. If you override `NEXT_PUBLIC_SITE_URL` at build time, supply an origin including the scheme. The repository path is appended automatically.

## Project notes

- Confirm publication rights for the nine supplied WebPs. Next.js serves them unchanged. All type is self-hosted through Fontsource.
- The item data lives in `app/collection.ts`. Saved selections stay in the visitor’s browser. There is no checkout or account service.
- The only design kit assets are the motion layer and two section modules from Design Taste Frontend, in `public/assets`.