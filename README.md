# Job Search Kit

Save jobs in Notion. Open a Claude Code session on this repo and say "Apply for the next job in my To Apply list". Claude maps your fit, writes a tailored CV and cover letter, checks them, and keeps your Notion tracker up to date. Tell it how you like things and it remembers.

**Setup guide:** https://deanjmoon.com/docs/2026-11-28-job-search-kit-guide-62ydca/index.html

## Keep this repo private

Once your details are in it, it holds your CV, phone number and every application. Never make it public.

## What's in here

| Path | What it is |
|---|---|
| `CLAUDE.md` | How Claude works with you. Read at the start of every session. |
| `profile/master-facts.md` | Your facts. Nothing goes on a CV unless it's here. |
| `profile/preferences.md` | Your style rules, added each time you give feedback. |
| `profile/base-cv.json` | Your general CV, made during setup. |
| `notion/` | How your Notion tracker is built, and its links. |
| `applications/` | One folder per job: the ad, the CV, the cover letter and notes. |
| `scripts/build-docs.mjs` | Turns a CV or cover letter into Word and PDF files. |
| `.claude/skills/` | The setup and job-application workflows. |

## Starting prompts

First session:

```
Start setup. I'll upload my CV and give you my LinkedIn URL.
```

Every job after that (new session each time):

```
Apply for the next job in my To Apply list.
```
