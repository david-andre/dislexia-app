# Product Definition & Release Plan

> Status: **draft for review** · Owner: product owner (david-andre) · Last update: 2026-11-24

## Problem

Children with dyslexia benefit from short, frequent, multisensory practice
(Orton-Gillingham). The adults supporting them — parents, tutors, teachers — have no
simple, free way to give that practice **and** see whether the child is improving.

## Vision

A free, dyslexia-focused web app that anyone can use. People can play immediately
without an account; those who want to follow a child over time and across devices
create a free supervisor account.

## Users

| Persona | Need | First release |
|---------|------|---------------|
| **Guest** (any visitor) | Try the games right now, no sign-up | v0.1 |
| **Supervisor** (parent, tutor or teacher) | Child profiles, progress on any device, evolution over time | v1.0 |
| **Child** | Play short, encouraging games | v0.1 — never has an account |
| Teacher with a class | Groups, sharing a child with parents | later |

## Release strategy

Two product milestones, versioned with **Semantic Versioning** (`MAJOR.MINOR.PATCH`).
Versions `0.x` mean "public, but the product is still taking shape"; `1.0.0` is the
first version with the full product promise.

### v0.1.0 — Public Guest Release

**Promise:** anyone opens the public URL and plays immediately. Progress and the skill
profile are kept **in that browser**.

In:
1. No login screen — visitors start directly as a guest (login hidden behind a feature flag)
2. Child profiles, games 1, 2 and 4, and the skill profile — all stored locally
3. Versioned local storage with migrations, so future releases never wipe a guest's progress
4. A visible note: "your progress is saved on this device"
5. Public HTTPS URL, deployed automatically from CI; versioned releases with a changelog

Out: accounts, server, database (nothing leaves the browser).

**Acceptance test:** a visitor opens the URL on a phone, creates a child, plays a level,
closes the browser, comes back — progress and profile are still there.

### v1.0.0 — Accounts (the full MVP)

**Promise:** a supervisor registers, a child plays on **device A**; later the supervisor
logs in on **device B** and sees the same child, the skill profile **and how each skill
changed over time**.

In:
1. Accounts — register, login, logout (email + password, JWT)
2. Children stored on the server, scoped to their supervisor
3. Every level attempt stored (history, not just best result)
4. Evolution view — skill scores over time per child
5. **Guest → account upgrade:** when a guest registers, their local progress is imported
6. Production backend: API + Postgres, daily backups with a tested restore
7. Privacy basics — minimal child data, privacy notice, account deletion removes all data

Out (later releases): Game 3, password reset & email verification, teacher groups,
mobile app.

## Product decisions

| # | Decision | Why |
|---|----------|-----|
| 1 | **Guest-first: no sign-up wall** | Most visitors only want to try it. Accounts are an upgrade, not a gate. |
| 2 | **Guest data lives in `localStorage`, schema-versioned** | Cookies are sent to the server on every request and cap at ~4 KB; there is no server in v0.1. Versioned keys + migrations are the enterprise answer to "never lose user data across releases". |
| 3 | **Store every attempt, derive "best result"** (v1.0) | An evolution view is impossible if only the best result is kept. |
| 4 | **Children never have accounts or contact data** | Keeps us far from the heaviest child-privacy obligations. |
| 5 | **Feature flags decide what a build exposes** | The same codebase ships v0.1 (guest only) and later v1.0 (accounts) without long-lived branches. |

## Non-functional requirements

| Area | v0.1 | v1.0 |
|------|------|------|
| Security | HTTPS, security headers | + hashed passwords, per-supervisor data scoping |
| Privacy | No personal data leaves the browser | Minimal data, cascade delete |
| Reliability | Static site, instant rollback to previous release | + daily DB backup, tested restore |
| Quality | CI green required to merge | + integration and E2E tests |
| Delivery | Merge → production < 15 min, no manual steps | same |
