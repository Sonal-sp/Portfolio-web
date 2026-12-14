# 🌍 Sonal Parmar | Interactive Miniature Digital World

<div align="center">

### **"ONE GLOBE. ONE DIGITAL WORLD. ENDLESS EXPLORATION."**

*An interactive 3D miniature digital planet built with React Three Fiber, Drei, Three.js, Framer Motion, Tailwind CSS, and Supabase.*

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.169-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres_RLS-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel)](https://portfolio-web-chi-sage.vercel.app/)

[🌐 **Live Experience**](https://portfolio-web-chi-sage.vercel.app/) • [💻 **GitHub**](https://github.com/Sonal-sp) • [🔗 **LinkedIn**](https://www.linkedin.com/in/sonal-parmar-8898752a2) • [🧩 **LeetCode**](https://leetcode.com/u/Sonal_parmar/)

</div>

---

## ✨ Experience Overview

Instead of a scrolling developer template, the **entire portfolio is one interactive, pastel 3D miniature globe**. Visitors rotate, zoom, hover, and click on five distinct landmarks anchored across the planet to open floating Framer Motion dialogue panels while keeping the globe in view.

### 🗺️ 5 Interactive Globe Locations

1. **Project City** — Prominent lavender glass rotunda, pastel towers, and footbridge. Displays all **9 verified projects** (`mini_redis` in Rust, `Nova`, `My Cute Photobooth`, `Cine-AI`, `Geo-Insights`, `SafeStep`, `CyberGuard Pro`, `Pokemon AR Simulator`, and `SwiftShift`) with custom SVG illustrations, category filters, architecture overviews, live demos, and GitHub links.
2. **Developer Workspace** — Cozy developer studio loft with dual glowing monitors and a cartoon programmer + helper bot. Displays technical skills organized across **Programming Languages**, **Frameworks & Libraries**, **Databases & Persistence**, **Developer Tools & Platforms**, and **AI, Data & Core Technologies**.
3. **AI Research Lab** — Futuristic mint bio-AI observatory with rotating radar dish and companion robot. Features Sonal's **DJSCE CSE (Data Science)** focus, **S4DS Creatives Co-Comm** and **DJS Polygon Editorial Co-Comm** roles, AI/NLP/CV systems, certifications, and research notes.
4. **About Me** — Pastel Curiosity Cottage with chimney smoke and character figurine. Covers Sonal's background, **MH CET State Rank 1566 / 70,000+**, **DJSCE S.Y. B.Tech CSE (Data Science)**, **K. J. Somaiya Polytechnic Diploma (94.00%)**, **KJSSC IT Support Internship**, and **GDG Pixelverse National Top 45**.
5. **Contact Station** — Coral-rose communication tower, red mailbox, and messenger bot. Powered by a **Supabase Postgres contact form** (`POST /api/contact`) with strict input validation and Row Level Security (`INSERT`-only policy for public visitors).

---

## ⚡ Performance & Visual Craft

- **Instanced Geometry**: Stylized trees and shrubs render via `InstancedMesh` (3 draw calls total).
- **Adaptive Quality**: Dynamic DPR scaling (`PerformanceMonitor`), lazy-loaded dialogue components (`next/dynamic`), tab visibility loop pausing (`visibilitychange`), reduced-motion media query support, and graceful WebGL fallback.
- **Zero-Snap Camera Rig**: Smooth damped camera fly-to when selecting landmarks and seamless return while preserving the globe's rotation orientation on close.

---

## 🗄️ Supabase Contact Schema

See [`supabase/migrations/20261213000000_create_contact_messages.sql`](supabase/migrations/20261213000000_create_contact_messages.sql) for the `public.contact_messages` table, column length/email constraints, and least-privilege RLS policies.

### Environment Variables

Create `.env.local` (see [`.env.example`](.env.example)):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key

# Optional Gmail SMTP notifications when Contact Station receives a message
GMAIL_USER=sonalparmar2697@gmail.com
GMAIL_APP_PASSWORD=your_16_char_gmail_app_password
CONTACT_TO_EMAIL=sonalparmar2697@gmail.com
```

---

## 🛠️ Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
