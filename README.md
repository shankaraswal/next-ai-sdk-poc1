Here’s a detailed README for your `next-ai-sdk-poc1` repo with a summary of its features, tech stack, and setup/run instructions:

***

# next-ai-sdk-poc1

A Next.js 15 project demonstrating four modern data fetching, API route, and static generation patterns using React 19 and TypeScript.  

## 🚀 Functionality & Features

- **Direct Client-Side API Fetching (Ex1)**  
  - Calls external APIs directly from the browser for real-time data.
  - Simple prototype, shows loading states, client-driven interactions.

- **Next.js API Route Handler (Ex2)**  
  - Uses `/api/ex2` route for server-side data fetching with caching, error handling.
  - Server handles transformation and exposes RESTful endpoint for the UI.
  - Example fetches products using the dummyjson.com API.

- **Server Component with ISR (Ex3)**  
  - Fetches data server-side leveraging Incremental Static Regeneration.
  - Optimized for SEO and performance, auto-revalidates data periodically.
  - Example loads product categories from the API.

- **Static Site Generation (SSG) with Params (Ex4)**  
  - Uses `generateStaticParams` for prebuilt category pages.
  - Maximizes performance with build-time generation.
  - Best for known routes and static content.

- **Image Optimization & Remote Patterns**
  - Support for remote images from specified hosts (dummyjson CDN).
  - Allows SVG loading and strict content security for images.

- **Component-based structure**
  - All pages and shared UI split into clean Next.js app directory structure.

## 🛠 Tech Stack (comma-separated)

Next.js, React, TypeScript, TailwindCSS, ESLint, PostCSS, Webpack/Turbopack, Vercel, Node.js, dummyjson.com API

## 📦 Install & Run

```sh
# Clone the repo
git clone https://github.com/shankaraswal/next-ai-sdk-poc1.git
cd next-ai-sdk-poc1

# Install dependencies (choose one)
npm install
yarn install
pnpm install

# Run dev server
npm run dev
# or
yarn dev
# or
pnpm dev

# Open in your browser
http://localhost:3000
```

## 🌐 Live Demo

Check: [next-ai-sdk-poc1.vercel.app](https://next-ai-sdk-poc1.vercel.app)

## 📖 How It Works

- Pages in `/app/ui/ex1` to `/app/ui/ex4` each show one data fetching style.
- Core routes `/api/ex2` and `/api/ex3` demonstrate Next.js API handlers.
- Static generation, ISR, and client/server rendering best practices included.
- Highly readable TypeScript with explicit types for all API models.

## ⚙️ Configuration

- **Image remote patterns** configured in `next.config.ts`.
- **Linting and formatting** handled via ESLint and Tailwind/PostCSS configs.
- **Development tools**: Turbopack (via Next.js scripts) for fast reloads.

***

**Tech Stack (comma-separated):**
Next.js, React, TypeScript, TailwindCSS, ESLint, PostCSS, Turbopack, Vercel, Node.js, dummyjson.com API
