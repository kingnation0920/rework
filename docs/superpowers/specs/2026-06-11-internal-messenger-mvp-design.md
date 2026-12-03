# Internal Messenger MVP Design

## Goal

Build a private internal messenger at `work.labrework.com` for up to 15 people. The MVP should support invite-only email magic link access, channels, realtime-ready messages, private file metadata, soft delete history, responsive desktop/mobile UI, and an AI-analysis-ready data shape.

## Product Scope

The MVP is not a full Slack clone. It is a small internal communication app designed to preserve company conversation data for later monthly or quarterly AI analysis.

Included:
- Email magic link entry screen
- Invite-only access model
- Channel-first workspace
- Message list and composer UI
- Soft delete and edit-history-ready message model
- Private attachment metadata model
- Audit log model
- Responsive PC/mobile web layout
- AI summary placeholders and permission concepts

Excluded from MVP:
- Native mobile apps
- Voice or video calls
- Push notifications
- Google Drive integration
- External app marketplace
- Fully autonomous AI agents

## Architecture

The internal app is mounted separately from the public site. `work.labrework.com` and `/work` render the work app shell, while the existing public site remains unchanged.

Frontend uses React and Vite. Supabase will provide Auth, Postgres, Realtime, and private Storage in the backend phase. The first implementation creates the frontend shell and typed domain model so Supabase integration can be added without reshaping UI state.

## Security Model

Browser developer tools cannot be hidden in a meaningful way. Security comes from never sending secrets or unauthorized data to the browser.

Required controls:
- No service role key in frontend code
- Login required for all internal routes
- Invite-only email allowlist
- Supabase Row Level Security on all exposed tables
- Private storage bucket for files
- Short-lived signed URLs for downloads
- Audit logs for login, channel membership, file access, admin actions, message edits, message deletes, and AI runs
- AI agents scoped by channel permission

## Data Model

Core tables planned for Supabase:
- `profiles`
- `invites`
- `channels`
- `channel_members`
- `messages`
- `message_versions`
- `attachments`
- `audit_logs`
- `room_summaries`
- `agent_permissions`
- `agent_runs`

Soft delete uses `deleted_at` and `deleted_by`. User screens show a deleted placeholder. Original text is preserved in `message_versions` or `audit_logs` for admin audit unless a later hard-delete policy is created.

## Responsive UX

Desktop uses a three-zone workspace:
- Sidebar
- Channel list
- Message pane

Mobile uses one focused flow:
- Workspace overview
- Channel list
- Message room

The MVP is responsive web first. PWA and push notifications come later.

## First Implementation Slice

The first implementation creates:
- Work app route detection
- Responsive messenger shell
- Mock invite/magic-link state
- Channel list and message pane
- Soft delete rendering behavior
- Type-safe sample workspace data
- Pure helper tests for route detection and deleted-message display
