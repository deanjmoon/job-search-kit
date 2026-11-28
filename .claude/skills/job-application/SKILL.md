---
name: job-application
description: End-to-end job application - read the ad, map the fit, write an ATS-safe tailored CV and cover letter, answer screening questions, check everything, draft outreach, and log it all in the Notion Job Applications tracker. Use when the person names a role, pastes a job ad, shares a Notion job link, says "apply for the next job" or "what's in my To Apply list", reports an application update (applied, interview, rejection), or says "review my applications".
---

# Job application

Read `profile/master-facts.md`, `profile/preferences.md` and `notion/config.md` first. Run the steps in order. Aim to have documents ready the same day the job is picked: early applications get read first.

Show the person the fit (step 2) before writing anything. After that, work straight through and hand over the finished documents.

## 1. Pick the job and read the ad

1. If they named a job or gave a link, use that. Otherwise query the To Apply view in Notion and list the jobs (title, company, closing date, fit if set) and ask which one. Suggest the one closing soonest with the best fit.
2. Read the job ad from the Notion page body (the Web Clipper puts it there). If the page has no ad text, ask them to paste it. Don't rely on opening the job website: it may be blocked from here.
3. Save the ad as `applications/YYYY.MM.DD - Company - Role/job-ad.md`.
4. Pull out: the exact job title, company, location, work type, salary, closing date, who it reports to, every responsibility and every requirement. Mark hard requirements (work rights, years, certificates, location) and nice-to-haves.
5. Check how old the ad is. Over 14 days old: say the shortlist may be forming, so a message to the recruiter matters more than polish.

## 2. The fit

1. Requirement map, one row each: requirement -> their best matching evidence from the master facts -> the ad's exact words to mirror -> Strong / Adjacent / Gap.
2. How to read their experience for sales development roles (SDR, BDR, inside sales): customer-facing retail and hospitality work is real evidence. Volume of conversations a shift, handling complaints, staying accurate under pressure, showing up for years, working to deadlines and targets all map to an SDR's daily work (calls, emails, objections, activity targets, resilience). Their study (for example cybersecurity) is evidence they can talk to technical buyers. Say it in the ad's language; never claim sales experience they don't have.
3. Company research in a few lines: what it sells, to whom, any recent news. Name the recruiter or likely hiring manager if the ad or LinkedIn shows one.
4. Set the Notion properties Company, Role Title, Industry, Fit, Location, Work Type, Salary, Closing Date. Write the map into the page's **Fit** callout and a TL;DR.
5. Show them the map and the fit rating in a short message. Flag any hard requirement they don't meet, especially work rights, and let them decide whether to go ahead.

## 3. Tailored CV

Start from `profile/base-cv.json`; save the tailored version as `cv.json` in the application folder.

ATS format (applicant tracking systems read the CV before a person does):
- Single column. No tables, columns, icons, photos, graphics or skill bars.
- Name and contact details in the body, never in a header or footer.
- Standard headings: Professional Summary, Core Skills, Professional Experience, Education, Certifications.
- The line under the name uses the ad's job title word for word, then a short descriptor.
- Web addresses written out as plain text (linkedin.com/in/...).
- Each role: Title | Employer | Location, dates on the right as `Mon YYYY - Mon YYYY`, 2-5 bullets.
- One page unless `profile/preferences.md` says otherwise.

Words:
- Use the ad's exact phrases wherever the facts truly support them (if the ad says "outbound prospecting", don't write "reaching out to customers").
- Each important keyword appears in a bullet as well as in Core Skills.
- Bullets lead with the number or outcome that matters most for this role.
- Write an acronym in full once: sales development representative (SDR), security information and event management (SIEM).
- Never hide keywords in white text or stuff them in.

Build it: `node scripts/build-docs.mjs <folder>/cv.json <folder>`. File name: `<Name> - CV - <Company> <Role>`.

## 4. Cover letter

1. Ask for 30 seconds of their own words: why this company, why this role. Voice-to-text is fine. If they say "just draft it", draft from the facts and the ad and mark it as a draft for them to change.
2. Keep their words and their order. Tidy grammar, cut filler, add no claims.
3. Shape: thanks for reviewing the application and the role name; why they want it, in their words; two or three proof points with numbers mapped to the ad's top needs; their LinkedIn; close "I'd welcome a conversation. Thank you again for your time."
4. One page, about 300 words. Contractions and short sentences. No sales pitch, no 90-day plan, never mention a gap or weakness.
5. Save as `cover-letter.json` in the folder and build it with the same script. File name: `<Name> - Cover Letter - <Company> <Role>`.

## 5. Screening questions

Ask them to paste the form's questions (or a screenshot). Draft every answer so it matches the CV exactly: titles, dates, location. Work rights are answered truthfully using the wording in `profile/master-facts.md`. Flag any question where an honest answer could screen them out and suggest the most accurate framing. Save the answers in `notes.md`.

## 6. Check before handing over (report the results)

1. Extract text from both PDFs (`pdftotext -layout`): reading order right, nothing missing, no odd characters.
2. Page count: CV within its limit, cover letter exactly one page, no role heading split from its bullets.
3. The headline matches the advertised title word for word.
4. Keyword coverage: list the ad's keywords found and missing; add any missing ones the facts support. Report hard requirements separately.
5. Every date, title and number matches `profile/master-facts.md`.
6. Screening answers match the CV.
7. Banned words from `profile/preferences.md`; no em-dashes.

Then send both PDFs in the chat. Tell them: upload the CV and cover letter as two separate files; if the portal has one upload box, combine them (cover letter first). After uploading, check the fields the portal auto-fills (job titles, dates, employers) and fix any it got wrong before submitting.

## 7. After they submit

1. When they say it's submitted: Status = Applied, Applied Date = the day they submitted, tick checklist items 1-3, attach the PDFs to the CV and Cover Letter properties (`notion/schema.md` section 6), fill the **Application Record** callout, and set Next Action "Follow up" with Next Action Date seven days out.
2. Draft outreach for them to send themselves:
   - A LinkedIn connection note to the recruiter or hiring manager, under 200 characters.
   - A short follow-up message for after they accept: thanks, the application is in, one line on why this role, ask for 15 minutes.
3. Record what was sent in **Follow-ups and Contacts** once they confirm.
4. Commit the application folder, push, open a pull request and give them the merge link.

Updates later: interview booked -> Status Interviewing, prepare likely questions and their answers from the facts (tick 5). Thank-you note after an interview (tick 6). Final result -> Status Done, one Outcome from `notion/schema.md`, Decision Date, **Outcome** callout (tick 7). Never mark a step done that didn't happen, and never invent a date.

## 8. Review how it's going

When they say "review my applications", or after every five finished applications:
- Read the Notion tracker and the application folders.
- Compare what got replies or interviews with what didn't: how fast they applied, whether they messaged someone, the fit rating, the industry.
- Separate what the evidence shows from guesses. A plain rejection doesn't prove a keyword problem.
- Recommend three to five changes. Add any they agree to in `profile/preferences.md`.

## Rules

- Never invent or inflate. Every claim traces to `profile/master-facts.md`.
- Never submit or send anything; they do.
- Plain, direct sentences. Australian spelling.
- Ask before changing a fact. Flag uncertainty instead of guessing.
