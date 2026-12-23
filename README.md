# Handcrafted Bangladesh

A community-platform prototype focused on showcasing Bangladeshi artisans, traditional crafts, creative work, and cultural stories.

## Overview

The application is designed around a simple idea: make it easier to explore local artisans and their work while giving craft communities a place to share stories and events.

## Implemented interface areas

- Home page with featured work and community sections
- Artisan directory and profile views
- Craft gallery
- Events and event-detail pages
- Stories and story-detail pages
- Authentication and profile screens
- Supabase client integration and demo-data initialization utilities

## Technology

- React 18 and TypeScript
- Vite
- Tailwind CSS
- shadcn/ui and Radix UI
- React Router
- TanStack Query
- Supabase client library

## Getting started

### Requirements

- Node.js (LTS recommended)
- npm

### Run locally

```bash
git clone https://github.com/itzmahadi/HandcraftedBangladesh.git
cd HandcraftedBangladesh
npm install
npm run dev
```

Open the local URL printed by Vite.

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Configuration and data notes

The codebase includes a Supabase client integration. Supabase-dependent functionality requires a correctly configured project and environment variables; never commit API secrets or private credentials.

Some artisan, story, and other content is supplied as demo/sample data in the source code, and a database seeding utility is present. Do not interpret the sample profiles, engagement figures, or event details as verified real-world information. The presence of an integration in the source does not by itself confirm that a production backend is configured or deployed.

## Project status

This is a work in progress and should be treated as a prototype rather than a production service. Before presenting it as a finished product, verify the backend configuration, review authentication and database access policies, replace sample content, add tests, and document a deployment.

## Roadmap

- Verify and document the Supabase schema, authentication, and row-level security policies
- Separate demo content from production data
- Add automated tests and accessibility checks
- Add screenshots and a live demo after deployment

## License

No license has been added yet. Contact the repository owner before reusing this project.
