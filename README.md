# TODO.md

A personal to-do manager with a Windows 95-inspired desktop interface. Built
with SvelteKit, Better Auth, and MongoDB.

## Run locally

1. Install Node.js and MongoDB, or use a MongoDB Atlas connection string.
2. Copy `.env.example` to `.env` and set `MONGO_MONGODB_URI`, public
   `BETTER_AUTH_URL`, and private `BETTER_AUTH_SECRET` with at least 32 random characters.
3. Run `npm install` and `npm run dev`.

TODO.md supports email/password registration and sign-in. To-do records are
stored in MongoDB and scoped to the signed-in user.

Categories can be created and removed from `/todos`. Each category has active
and completed filtered views, and tasks can be assigned a category from their
detail page. Removing a category leaves its tasks intact and clears their
category assignment.

Run `npm run check` for Svelte and TypeScript diagnostics, or `npm run build`
for a production build.
