# LabRework AI Agent Proposal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create and verify a 26-slide editable PPTX proposal for Lab Re:work's two-day job-redesign and AI-agent course.

**Architecture:** Build a new 1280×720 presentation from scratch with `@oai/artifact-tool`. A single ES module owns reusable slide primitives, the approved 26-slide narrative, speaker-note source blocks, export, and preview generation. Scratch files remain under `.tmp`; only the final PPTX is written to `outputs`.

**Tech Stack:** JavaScript ES modules, `@oai/artifact-tool`, bundled Node.js runtime, bundled presentation render and overflow tools.

---

### Task 1: Prepare build workspace and assets

**Files:**
- Create: `.tmp/labrework-ai-agent-proposal/source-notes.txt`
- Create: `.tmp/labrework-ai-agent-proposal/assets/001.jpg`
- Create: `.tmp/labrework-ai-agent-proposal/assets/002.jpg`
- Create: `.tmp/labrework-ai-agent-proposal/assets/003.jpg`
- Create: `.tmp/labrework-ai-agent-proposal/assets/004.jpg`
- Create: `.tmp/labrework-ai-agent-proposal/assets/005.jpg`

- [ ] Copy the five approved local expert portraits from `public/` into the scratch asset directory.
- [ ] Record the source PPTX, eight PDFs, website URL, and source-removal rules in `source-notes.txt`.
- [ ] Verify exactly five portrait files exist and all have non-zero size.

### Task 2: Author the presentation module

**Files:**
- Create: `.tmp/labrework-ai-agent-proposal/build-proposal.mjs`

- [ ] Import `fs/promises`, `Presentation`, and `PresentationFile`.
- [ ] Define the approved palette: `#2563EB`, `#0F172A`, `#111827`, `#475569`, `#EFF6FF`, `#F8FAFC`, and `#FFFFFF`.
- [ ] Implement reusable helpers for text, rules, section labels, page numbers, images, source notes, workflow stages, module timelines, and comparison layouts.
- [ ] Create the exact 26 slides listed in `docs/superpowers/specs/2026-08-21-labrework-ai-agent-proposal-design.md`.
- [ ] Add all five experts to slide 24 and the expert-role matrix to slide 25.
- [ ] Add `[Sources]` blocks to speaker notes for all source-dependent slides.
- [ ] Export slide PNGs, a deck montage, layout JSON, and the final PPTX.

### Task 3: Generate the artifact

**Files:**
- Create: `outputs/랩리워크_AI시대_직무재설계와_AI에이전트_교육제안서.pptx`

- [ ] Run the required artifact-operation marker once for one PPTX output.
- [ ] Link the build directory's `node_modules` to the bundled runtime packages.
- [ ] Execute `build-proposal.mjs` with the bundled Node.js executable and runtime variables.
- [ ] Verify the PPTX exists, is non-empty, and the generated preview count is 26.

### Task 4: Validate structure and rendering

**Files:**
- Inspect: `.tmp/labrework-ai-agent-proposal/rendered/slide-*.png`
- Inspect: `.tmp/labrework-ai-agent-proposal/deck-montage.webp`

- [ ] Run `slides_test.py` against the final PPTX; require zero overflow failures.
- [ ] Render all 26 slides with `render_slides.py`.
- [ ] Create a contact sheet and inspect deck-level pacing, white/navy rhythm, and expert-photo consistency.
- [ ] Inspect every slide at full size for overlap, clipping, broken Korean glyphs, wrapped titles, and unreadable tables.
- [ ] Patch the authoring module and repeat generation and verification until defects reach zero.

### Task 5: Final requirement audit

**Files:**
- Inspect: `outputs/랩리워크_AI시대_직무재설계와_AI에이전트_교육제안서.pptx`

- [ ] Confirm 26 slides, 2-day/14-hour/9-module facts, six deliverables, three anonymized case patterns, FTE example, all five experts, and Lab Re:work contact.
- [ ] Confirm no KMA, customer-company, third-party instructor, quote, price, venue, or third-party contact remains in visible slide copy.
- [ ] Confirm source notes exist and the original files were not modified.
