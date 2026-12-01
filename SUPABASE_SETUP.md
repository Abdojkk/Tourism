# Supabase and Gemini setup

The site now uses Supabase Auth and a row-level-secured `trips` table. Trip planning calls Gemini through a Supabase Edge Function; the Gemini API key is never put in browser code.

The integration uses the Supabase project URL and public anon/publishable key in `app-config.js`. Keep service-role and Gemini keys out of browser code.

## 1. Create a Supabase project

1. Create a project at [supabase.com](https://supabase.com/).
2. In **Project Settings → API**, copy the Project URL and the public `anon`/publishable key.
3. Add both values to `app-config.js`:

   ```js
   window.WORLD_GUIDE_CONFIG = {
     supabaseUrl: "https://YOUR_PROJECT.supabase.co",
     supabaseAnonKey: "YOUR_PUBLIC_ANON_KEY"
   };
   ```

   The anon/publishable key is intended for browser use. Never put a `service_role` key or Gemini API key in this file.

## 2. Create the private trip store

Run `supabase/schema.sql` once in the Supabase SQL Editor. Row-level security policies restrict reading, creating, updating, and deleting trips to their owner.

### Enable profile photo uploads

Run `supabase/avatar-storage.sql` in the Supabase SQL Editor. It creates the public `avatars` bucket (images are limited to 5 MB) and allows each signed-in user to manage files only in their own user-ID folder. The account dashboard stores the display name and public avatar URL in that user's Supabase Auth metadata.

## 3. Enable email sign-in

In **Authentication → Providers**, enable Email. Configure the project's Site URL and redirect URLs for the URL where this site will be hosted. Supabase may require users to confirm their email before their first sign-in.

## 4. Deploy the Gemini planner

Install and sign in to the [Supabase CLI](https://supabase.com/docs/guides/cli), then run these commands from the project directory:

```text
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set GEMINI_API_KEY=YOUR_GEMINI_API_KEY
supabase functions deploy plan-trip
```

The function uses the `gemini-2.5-flash` model. Set the secret in Supabase; do not share it in chat or commit it to source control.

## 5. Serve the site over HTTP or HTTPS

Open the site through its hosted URL or a local web server, rather than `file://`. Supabase Auth and Edge Function calls require a configured project and an allowed site URL. For local testing, use the VS Code Live Server extension or another static HTTP server, then add that exact origin (for example `http://127.0.0.1:5500`) to Supabase's redirect URLs.

## Troubleshooting

- **Login/signup says Supabase is not configured:** fill in both `supabaseUrl` and the public `supabaseAnonKey` in `app-config.js`, then reload the page over HTTP/HTTPS. Do not use a `service_role` key.
- **The Supabase client rejects the URL/key:** copy the Project URL and public anon/publishable key from the same project. Do not include surrounding whitespace.
- **Signup succeeds but login does not:** check whether email confirmation is enabled and use the confirmation link. Also confirm Email is enabled under Authentication → Providers and the current site URL is allowed.
- **Login works but saved trips fail:** run `supabase/schema.sql` in the SQL Editor. This schema is only needed for saving and listing trips.
- **AI planning reports that the function is missing:** deploy it with `supabase functions deploy plan-trip` from the linked project.
- **AI planning reports a missing Gemini key:** set the server-side `GEMINI_API_KEY` secret and redeploy or retry. Never place this secret in `app-config.js`.
