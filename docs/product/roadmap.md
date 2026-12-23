# Roadmap

> Status: **draft for review** · Each phase lists the product outcome **and** the
> system-design / delivery concepts it exists to teach. Phases end with a demo and a
> short retrospective.

## Phase 0 — Foundations (how we work)

**Outcome:** nothing reaches `master` without review and green checks.

- Clean the working tree; short-lived branches + pull requests
- Conventional Commits; ADR process (`docs/adr/`)
- GitHub Project board; backlog as issues
- CI with GitHub Actions: lint, typecheck, test on every PR; branch protection
- Agent tooling: a hook that runs checks before Claude finishes; a skill for writing ADRs

**Concepts:** trunk-based development, PR workflow, ADRs, CI, branch protection, Claude hooks & skills

## Phase 1 — Public Guest Release → `v0.1.0`

**Outcome:** the game is live on a public HTTPS URL; anyone can play without signing up.

- Feature flag: guest mode on, login hidden
- Versioned local storage with migrations
- Static build served from the VPS (Docker + reverse proxy with TLS)
- CD on merge; automated releases: version bump, changelog, git tag, GitHub Release
- Instant rollback to the previous release

**Concepts:** semantic versioning, release automation, feature flags, client-side data
migrations, containers, CD, rollback

## Phase 2 — Operate the public release (`v0.x` patches/minors)

**Outcome:** we know how it's used and when it breaks.

- Privacy-friendly, cookieless analytics (how many people play, which games)
- Frontend error tracking, uptime checks
- Dependency and security scanning in CI
- Agent tooling: Claude in GitHub Actions for PR review / issue triage

**Concepts:** observability, product metrics, supply-chain security, release cadence

## Phase 3 — Backend (modular monolith)

**Outcome:** the API serves accounts, children, attempts and skills (behind a flag, not public yet).

- NestJS + Prisma + Postgres, local stack with Docker Compose
- Modules: `auth`, `children`, `attempts`, `skills` (reuses `@dislexia/shared/skills`)
- Contract-first API from `@dislexia/shared/contracts`; integration tests on a real database
- Staging environment
- Agent tooling: review subagent on every PR

**Concepts:** modular monolith, module boundaries, data modelling, auth, testing pyramid,
environments (staging vs production), subagents

## Phase 4 — Accounts release → `v1.0.0`

**Outcome:** the full MVP promise in production.

- Frontend wired to the API; guest → account upgrade imports local progress
- Evolution view
- E2E test of the v1.0 acceptance scenario (Playwright)
- Separate DB host, secrets management, daily backups with tested restore

**Concepts:** data migration between storage tiers, E2E testing, backups/DR, launch checklist

## Phase 5 — Iterate (enterprise feature cycle)

- Game 3 as a full cycle: idea → spec → ADR → PRs → feature flag → release
- Password reset + email verification; teacher groups if users ask
- SLOs and alerting for the API
- Agent tooling: package our skills, hooks and agents as a project plugin

**Concepts:** product discovery, progressive delivery, SLOs, plugins

## Phase 6 — Evolve the architecture

- Extract skills computation into its own service behind a message broker
- Events (`AttemptRecorded` → `SkillProfileUpdated`), idempotency, retries
- Revisit infra escalation (managed DB, Terraform, k8s)

**Concepts:** event-driven architecture, async messaging, service extraction, IaC
