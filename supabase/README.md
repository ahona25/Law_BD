# Law_BD - Supabase Database Setup Guide

This directory contains the complete PostgreSQL database schema, indexes, Row Level Security (RLS) policies, and 300 verified advocates seed data for Law_BD.

---

## 📁 Files Included

| File | Description |
| :--- | :--- |
| **`lawyers_full_setup.sql`** | **All-in-One SQL Script**: Creates table, indexes, RLS policies, and inserts all 300 Advocates across all 64 districts. **Copy-paste this file directly into Supabase SQL Editor.** |
| **`schema.sql`** | Table schema, indexes, and RLS policies only (without seed data). |

---

## 🚀 Quick Step-by-Step Setup in Supabase

### Step 1: Open Supabase Project
1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard) and log in.
2. Select your project (or click **New Project**).

### Step 2: Run the SQL Script
1. In the left navigation menu, click on the **SQL Editor** (icon `>_`).
2. Click **+ New Query**.
3. Open [`lawyers_full_setup.sql`](./lawyers_full_setup.sql) in this folder, copy its entire contents, and paste it into the SQL Editor.
4. Click **Run** (or press `Ctrl + Enter`).
5. You will see:
   ```
   Success. No rows returned.
   ```
   All 300 Advocates across 64 districts are now populated into the `lawyers` table with Row Level Security enabled for public reading!

### Step 3: Get API Keys
1. In the left navigation menu, click on ⚙️ **Project Settings**.
2. Click **API** under the Configuration section.
3. Copy:
   - **Project URL** (e.g., `https://xyzabcdefg.supabase.co`)
   - **Project API Keys** -> `anon` / `public` key (e.g., `eyJhbGciOi...`)

### Step 4: Configure Vercel / Environment Variables
Add these environment variables to your Vercel Project (**Settings** -> **Environment Variables**) and your local `.env`:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key-here
```

---

## 🔒 Security & Performance
- **Row Level Security (RLS)** is enabled by default. Public visitors can read/search all lawyers.
- **Indexes** are created for `division`, `district`, `court_level`, `rating`, `experience_years`, and GIN index for `specialties` JSONB array.
- The frontend automatically detects when Supabase is configured and queries Supabase directly on Vercel deployments!
