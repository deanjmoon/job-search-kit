---
name: kit-setup
description: First-time setup of the Job Search Kit - fill in the person's master facts from their CV and LinkedIn, build their Job Applications database in their own Notion, make their base CV, and check everything works. Use when profile/master-facts.md still has {{ placeholders, notion/config.md has no database link, or the person says "set me up", "first session" or "start setup".
---

# Kit setup

Run once, in this order. Tell the person what each step is for in one line before you do it. Expect about 30-45 minutes.

## 1. Check the connections

1. **Notion connector.** Look for Notion tools (names containing `notion`). If there are none, stop and tell them:
   "Notion isn't connected yet. Go to claude.ai/customize/connectors, click Notion, then Connect, and allow access to your workspace. Then start a new session with this repo and say 'start setup'."
2. **GitHub.** You are running in their copy of the repo, so this already works. If a push fails later, tell them to reconnect GitHub at claude.ai/connect-github.

## 2. Their facts

1. Ask them to upload their latest CV (the PDF) and paste their LinkedIn profile URL. If they have a PDF of their LinkedIn profile, take that too (LinkedIn: Me, View profile, Resources, Save to PDF).
2. Read everything and fill in `profile/master-facts.md`. Where the CV and LinkedIn disagree (dates, titles, names), don't guess: list each difference and ask which is right.
3. Ask, as one short list, only for what's missing: work rights and the honest wording for screening questions, target roles, numbers for each job (customers or orders a shift, targets, awards), languages, anything they want left off.
4. Show them the finished facts in one message and ask them to confirm or correct. Nothing goes on a CV until they confirm.

## 3. Notion tracker

Follow `notion/schema.md` exactly:
1. Create the `Job Search` page (private, top level) with its callout.
2. Create the `Job Applications` database under it with the schema as written.
3. Add the three views: Pipeline, To Apply, Follow-ups.
4. Write every link and ID into `notion/config.md`. Give Notion links in the form `https://www.notion.so/<id>`.
5. Tell them: "Open Job Search in Notion's left sidebar. Click the star at the top right to add it to Favourites so it's always one click away."

## 4. Web Clipper test

Walk them through saving one real job ad with the Notion Web Clipper:
1. Install it: Chrome Web Store, search "Notion Web Clipper", Add to Chrome, then pin it (puzzle-piece icon, pin). On Safari or iPhone, use the Share button and choose Notion.
2. Open a job ad (LinkedIn, SEEK or the company's careers page), click the Notion icon, set "Add to" to **Job Applications**, and Save page.
3. You then read the new page, fill in Company, Role Title, Industry, Location, Work Type, Salary and Closing Date from the ad, rename it `YYYY.MM.DD | Company - Role Title` (the date it was saved), and add the callouts from `notion/schema.md` section 5 above the ad text.
4. If the clipped page has no ad text (LinkedIn sometimes blocks it), ask them to copy the ad text from the page and paste it into the chat; you add it to the page in a callout titled **Job Ad**.

## 5. Base CV

1. Write `profile/base-cv.json` from the confirmed facts, in the format of `templates/cv.example.json`: one page, aimed at their target roles, no job-specific tailoring.
2. Build it: `node scripts/build-docs.mjs profile/base-cv.json profile/`. If it says `docx` is missing, run `npm install` first.
3. Check it: one page, text extracts cleanly (`pdftotext -layout`), dates match the facts.
4. Send them the PDF and ask for feedback. Record anything they say in `profile/preferences.md`.

## 6. Save and finish

1. Commit (`Set up profile, Notion links and base CV`), push, open a pull request, and give them the link with: "Tap Merge pull request, then Confirm merge. This saves your setup for every future session."
2. Tell them how to start each job from now on, in a code block they can copy:

```
Apply for the next job in my To Apply list.
```

3. Suggest they start a fresh session for their first application.
