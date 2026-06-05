# EduFlow — Student Learning Dashboard

A dark-mode student dashboard built with Next.js 14 App Router, Supabase, Tailwind CSS, and Framer Motion.

## Setup

1. **Clone the repo**
   ```bash
   git clone <your-repo-url>
   cd eduflow
   npm install
   ```

2. **Create a Supabase project** at [supabase.com](https://supabase.com)

3. **Create the courses table** in your Supabase SQL editor:
   ```sql
   create table courses (
     id uuid primary key default gen_random_uuid(),
     title text not null,
     progress integer not null default 0,
     icon_name text not null,
     created_at timestamp with time zone default now()
   );
   ```

4. **Seed the table**:
   ```sql
   insert into courses (title, progress, icon_name) values
     ('Advanced React Patterns', 75, 'Zap'),
     ('System Design Fundamentals', 52, 'Layers'),
     ('Machine Learning Basics', 30, 'Brain'),
     ('TypeScript Mastery', 88, 'Code');
   ```

5. **Set environment variables** — copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase project URL and anon key from Project Settings → API.

6. **Run the dev server**:
   ```bash
   npm run dev
   ```

## Architecture

### Server / Client Component Split

- `app/dashboard/page.tsx` is a **Server Component**. It fetches course data directly from Supabase using `@supabase/ssr`, which lets us use cookies securely on the server.
- The fetched data is passed as props to client components like `CourseCard` which need Framer Motion for animations.
- `<Suspense>` wraps the async data fetching, and `loading.tsx` shows a skeleton grid while data loads.

### Why `@supabase/ssr` over `supabase-js`

`@supabase/ssr` is designed for Next.js App Router. It handles cookies correctly in Server Components and avoids the need for client-side fetching for data that doesn't need interactivity.

### Animations

All animations use `transform` and `opacity` only — no `width`, `height`, or `margin` changes — to avoid layout shifts and stay GPU-accelerated.

- Tiles stagger in using individual `transition.delay` values
- Progress bars animate from 0% to their value using Framer Motion's `animate` prop
- Card hover uses spring physics: `stiffness: 300, damping: 20`
- Sidebar nav highlight uses `layoutId` for smooth transitions between items

## Deploy

Push to GitHub and import to [Vercel](https://vercel.com). Add your two environment variables in Vercel's project settings.
