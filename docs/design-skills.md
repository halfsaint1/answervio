# Design skills: installation and use

All five skills from the brief were installed **project-locally** on 23 November 2026, after reviewing each package before running it. Nothing was installed globally by these steps, apart from Impeccable's engine binary, which its shim caches in the user's home folder (noted below).

The skill folders are **not committed** (`.agents/`, `.claude/`, `agent/skills/`, `.cursor/skills/`, `.cursor/agents/` are git-ignored; `agent/skills/` is a further copy of the Emil skills written by the `skills` CLI). They are third-party content. Re-create them with the commands below.

## Summary

| Skill | Command | Result | Installed to | SKILL.md read |
| --- | --- | --- | --- | --- |
| UI/UX Pro Max | `npx -y ui-ux-pro-max-cli@2.15.0 init --ai cursor` | Installed | `.cursor/skills/ui-ux-pro-max` plus `banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling` | Yes |
| Taste (design-taste-frontend) | `npx -y skills@1.9.0 add Leonxlnx/taste-skill --skill design-taste-frontend -a cursor -y` | Installed, scripts not run | `.agents/skills/design-taste-frontend` | Yes |
| Emil Kowalski skills | `npx -y skills@1.9.0 add emilkowalski/skills --all -a cursor -y` | Installed | `.agents/skills/*` (animate, review-animations, emil-design-eng, choreograph, break-ui and others); mirrored into `.claude/skills` as Windows junctions by the installer | `emil-design-eng` (part), `review-animations` (full) |
| Anthropic frontend-design | `npx -y skills@1.9.0 add anthropics/skills --skill frontend-design -a cursor -y` | Installed | `.agents/skills/frontend-design` | Yes |
| Impeccable 4.10.0 | `npx -y impeccable@4.10.0 install --providers=cursor --scope=project --no-hooks -y` | Installed, hooks **not** enabled | `.cursor/skills/impeccable`, `.cursor/agents/impeccable-*` | Yes, plus `craft-floor.md` and part of `new-work.md` |

No install failed.

`skills-lock.json`, which is committed, records the exact source repository, commit and content hash of every skill installed with the `skills` CLI:

- Taste: `Leonxlnx/taste-skill` at `6c0b5c7`.
- Emil Kowalski's 20 skills: `emilkowalski/skills` at `64eb3de`.
- frontend-design: `anthropics/skills` at `e4bb5d9`.

The frontend-design command line above is reconstructed. The lockfile confirms its source and commit.

## What was reviewed before running

- **npm packages.** None of `ui-ux-pro-max-cli`, `skills` or `impeccable` declares npm `preinstall`, `install` or `postinstall` scripts.
- **UI/UX Pro Max CLI.** Downloads and extracts a release zip from the project's GitHub repository. It contains a self-update path that runs `npm install -g`. That path was not triggered.
- **skills.sh security ratings, shown by the `skills` CLI:**
  - Taste: Gen "Critical Risk", Snyk "Med Risk".
  - Anthropic frontend-design: Gen "Safe", Snyk "Low Risk".
- **Taste.** Its `SKILL.md` frontmatter declares a Claude Code `Stop` hook that runs `scripts/gate.mjs`. Cursor does not execute that hook, and none of the skill's scripts (`gate.mjs` and others) were run. Only the written guidance was used.
- **Impeccable.**
  - The launcher shim verifies its engine binary against a published checksum list before running it.
  - The engine binary v0.1.27 was cached at `C:\Users\oyebo\.impeccable\bin\0.1.27\impeccable.exe`, outside the project.
  - A separate, older global Impeccable 4.6.0 already existed on this machine and was not changed.
- **Impeccable hooks.** Installed with `--no-hooks`. Its hooks run the detector automatically on every agent edit (see `.cursor/skills/impeccable/reference/hooks.md`). They were reviewed and left off, because automatic edit-time hooks add noise during a large build and the manual `detect` run covers the same checks. Enabling them is safe, but it's a decision for the team.

## How each skill was used

- **Impeccable** led the design process:
  - `context`, which reported no PRODUCT.md, so `PRODUCT.md` was written from the brief with assumptions labelled.
  - `concept-seed --scope direction` (key `47a3ab9c710000c96df6deeba6026d63`, form candidate 4).
  - The direction contract in `.impeccable/home-brief.md`: "every call becomes a job sheet".
  - A `detect` pass on source and on the running production build at 390×844 and 1440×900:
    - Source: 0 findings.
    - 390px: two findings, tight leading on a heading-styled paragraph and decorative repeating stripes in the diary visual. Both were fixed.
    - 1440px: 0 anti-patterns, with advisory single-word line endings only. `text-wrap: pretty` is already set.
- **Taste (design-taste-frontend)** and **Anthropic frontend-design** were used as rule lists against generic output:
  - No purple gradients, robots, numbered "01/02/03" labels or eyebrow labels.
  - No three-identical-card grids, fake dashboards or fake live activity.
  - One accent colour, a semi-condensed display face and real photography.
- **UI/UX Pro Max** informed checks on contrast, touch targets (44px minimum), form patterns (labels, inline errors and an error summary) and the type scale.
- **Emil Kowalski's skills** shaped the motion:
  - Custom ease-out curves.
  - Sub-300ms UI transitions, with the menu drawer and accordion as the documented exceptions.
  - Hover motion only where hover exists.
  - Reduced-motion variants.
- **Emil `review-animations`** was run after the build. Findings fixed:

| Before | After | Why |
| --- | --- | --- |
| Hero sheet entrance `700ms` | `520ms`, ease-out | Rare first-view entrance, but 700ms dragged |
| Stamp keyframe `360ms` | `300ms` | Keep the demo feedback snappy |
| Row ink-in `320ms` | `240ms` | Row fill is feedback, not a show |
| Trade thumbnail zoom `500ms`, no reduced-motion variant | `300ms`, disabled with `motion-reduce` | Sub-300ms hover feedback; respect reduced motion |
| Mobile menu: no transition under reduced motion | Opacity-only 160ms fade | Reduced motion should be gentler, not zero |

Verdict after fixes: approve. No `transition: all`, no `scale(0)`, no `ease-in` on UI and no layout-property animation, apart from the measured-height accordion, which is the documented exception.
