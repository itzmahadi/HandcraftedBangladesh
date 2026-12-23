# Handcrafted Bangladesh

A responsive React and TypeScript portfolio prototype exploring how a digital directory could celebrate Bangladeshi artisans and traditional crafts.

> **Status: frontend prototype.** This repository currently demonstrates the interface and client-side directory filtering. It is not a live artisan marketplace or production service.

## Features

- Responsive landing page and artisan directory
- Search by artisan name, craft, location or description
- Filter the directory by craft category
- Empty state with a clear-filters action
- Clickable sample artisan profiles in a detail dialog
- Local-only inquiry form demo with browser validation and a clear non-delivery notice
- Accessible labels, button states and reduced-motion support
- Unit tests for directory filtering and catalog integrity
- Continuous integration for tests, linting and production builds

## Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Node.js built-in test runner

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/itzmahadi/HandcraftedBangladesh.git
cd HandcraftedBangladesh
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Quality checks

```bash
npm test
npm run lint
npm run build
```

## Project structure

```text
src/
  App.tsx             # Directory, sample profile dialog and inquiry demo
  App.css             # Layout and responsive styles
  lib/artisans.js     # Sample catalog and pure filtering function
  main.tsx            # React application entry point
tests/
  artisans.test.js    # Catalog and filtering tests
.github/workflows/
  ci.yml              # Automated test, lint and build checks
```

## Data and image notice

All artisan names, profiles, locations and descriptions in the directory are illustrative sample content. They are not verified real people or business listings. Images are loaded from Unsplash URLs and require an internet connection. Replace sample records only with content that has been verified and used with permission.

## Backend and security status

The current showcased interface does not connect to a production backend, transmit or store inquiry submissions, or process payments. The profile dialog and inquiry form are local-only demonstrations. Supabase integration and database policies are not claimed as operational. Before adding real accounts or user-generated content, configure environment variables, review authentication and row-level security policies, validate uploads, and add server-side protections.

## Roadmap

- [ ] Verify and document backend schema and access policies before reconnecting Supabase
- [ ] Add verified artisan profiles with permission to publish
- [x] Add sample profile details and a local-only inquiry form demonstration
- [ ] Add end-to-end and accessibility testing
- [ ] Deploy a public demo and add screenshots

## License

No license has been added. Contact the repository owner before reusing this project.
