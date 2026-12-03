# Internal Messenger MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first frontend slice of the private `work.labrework.com` internal messenger MVP.

**Architecture:** Add a separate work app shell that renders only on `work.labrework.com` or `/work`. Keep the existing public site intact. Use typed domain data and pure helpers so backend Supabase integration can follow without rewriting UI.

**Tech Stack:** React 19, Vite, TypeScript, Tailwind CSS, lucide-react, tsx-based TypeScript smoke tests.

---

### Task 1: Work App Routing And Domain Helpers

**Files:**
- Create: `src/work/workTypes.ts`
- Create: `src/work/workData.ts`
- Create: `src/work/workData.test.ts`
- Modify: `src/App.tsx`

- [ ] **Step 1: Write tests for work route detection and message display**

Create `src/work/workData.test.ts` with tests for `isWorkAppLocation` and `getMessageDisplayText`.

- [ ] **Step 2: Run tests and verify RED**

Run: `npx tsx src/work/workData.test.ts`

Expected: fail because `workData.ts` does not exist yet.

- [ ] **Step 3: Add domain types and helper functions**

Create `src/work/workTypes.ts` and `src/work/workData.ts` with channel, message, attachment, audit, and AI summary types plus sample data.

- [ ] **Step 4: Run tests and verify GREEN**

Run: `npx tsx src/work/workData.test.ts`

Expected: tests pass.

### Task 2: Responsive Work App Shell

**Files:**
- Create: `src/work/WorkApp.tsx`
- Create: `src/work/WorkApp.css`
- Modify: `src/App.tsx`

- [ ] **Step 1: Build work app shell**

Create a responsive messenger UI with auth panel, sidebar, channel list, message panel, composer, file panel, audit panel, and AI summary panel.

- [ ] **Step 2: Mount work app conditionally**

Modify `src/App.tsx` so the work app renders for `work.labrework.com` and `/work`.

- [ ] **Step 3: Verify typecheck**

Run: `npm run lint`

Expected: TypeScript passes.

### Task 3: Build Verification

**Files:**
- Modify only files touched by previous tasks if verification exposes errors.

- [ ] **Step 1: Run production build**

Run: `npm run build`

Expected: Vite build and SEO prerender complete.

- [ ] **Step 2: Report current MVP state**

Summarize implemented slice, verification output, and next backend steps.
