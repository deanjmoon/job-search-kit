# Notion job tracker: schema and page layout

`kit-setup` builds this in the person's own Notion through the Notion connector. Tested on 28 Nov 2026: the database, all three views, a job page with callouts and a PDF in the CV field all created without errors.

## 1. Parent page

Create a private top-level page titled `Job Search`, with one callout:

```
<callout color="gray_bg">
**Job Search**

Your job tracker lives below. Save jobs here with the Notion Web Clipper (choose "Job Applications"). Claude reads this database and keeps it up to date.
</callout>
```

## 2. Database

Title `Job Applications`, parent the `Job Search` page. Create it with this exact schema (the `notion-create-database` tool takes it as `schema`):

```sql
CREATE TABLE ("Job" TITLE COMMENT 'YYYY.MM.DD | Company - Role Title', "Status" STATUS('To apply':gray:to_do, 'Applied':blue:in_progress, 'Interviewing':purple:in_progress, 'Done':green:complete), "Outcome" SELECT('Offer':green, 'Offer declined':blue, 'Rejected':red, 'Disqualified':orange, 'Withdrawn':gray, 'No response':brown, 'Missed application':yellow, 'Not pursued':default) COMMENT 'Only set when Status is Done', "Company" RICH_TEXT, "Role Title" RICH_TEXT, "URL" URL COMMENT 'Job ad link. The Notion Web Clipper fills this', "Industry" SELECT('Cybersecurity':blue, 'SaaS':purple, 'Other tech':gray, 'Other':default), "Fit" SELECT('Strong':green, 'Good':yellow, 'Stretch':orange), "Location" RICH_TEXT, "Work Type" SELECT('On-site':default, 'Hybrid':blue, 'Remote':green), "Salary" RICH_TEXT, "Contact" RICH_TEXT COMMENT 'Recruiter or hiring manager', "Date Saved" CREATED_TIME, "Closing Date" DATE, "Applied Date" DATE, "Next Action" RICH_TEXT, "Next Action Date" DATE, "Decision Date" DATE, "CV" FILES, "Cover Letter" FILES, "TL;DR" RICH_TEXT)
```

The property named `URL` must be written `userDefined:URL` when you set it through the connector.

## 3. Views

Add these to the database (`notion-create-view`, `database_id` = the database, `data_source_id` = its collection):

| Name | Type | configure |
|---|---|---|
| Pipeline | board | `GROUP BY "Status" BY GROUP SHOW EMPTY; SHOW "Company", "Fit", "Next Action Date"; CARD LAYOUT compact` |
| To Apply | table | `FILTER "Status" = "To apply"; SORT BY "Closing Date" ASC; SHOW "Job", "Company", "Role Title", "Fit", "Industry", "Closing Date", "URL"` |
| Follow-ups | table | `FILTER "Next Action Date" IS NOT EMPTY; SORT BY "Next Action Date" ASC; SHOW "Job", "Status", "Next Action", "Next Action Date", "Contact"` |

## 4. Status and Outcome

- **To apply:** saved, not submitted yet. Outcome empty.
- **Applied:** submitted (the employer's receipt email, or the person says they submitted). Outcome empty.
- **Interviewing:** any screening call or interview booked. Outcome empty.
- **Done:** nothing more will happen. Set exactly one Outcome:
  - Offer = offer received and accepted
  - Offer declined = offer received and turned down
  - Rejected = the employer said no
  - Disqualified = failed a hard requirement (work rights, a required certificate), with evidence
  - Withdrawn = they pulled out after applying
  - No response = applied, followed up twice over 30 days, nothing back
  - Missed application = the ad closed before they applied
  - Not pursued = decided not to apply

Never invent dates. A receipt email proves they applied; it doesn't mean rejection.

## 5. Job page layout

Pages saved with the Web Clipper hold the job ad's text in the body. Leave it there and add these callouts **above** it (insert at the start of the page). Fill each one as the work happens; never put loose text outside a callout.

```
<callout color="gray_bg">
**TL;DR**

One or two lines: the role, the fit, what happens next.
</callout>
<callout color="blue_bg">
**Checklist**

- [ ] 1. CV tailored
- [ ] 2. Cover letter written
- [ ] 3. Application submitted
- [ ] 4. Follow-up sent (LinkedIn note and email)
- [ ] 5. Interview prepared
- [ ] 6. Thank-you sent
- [ ] 7. Outcome recorded
</callout>
<callout color="green_bg">
**Fit**

The requirement map: each requirement, the matching evidence, Strong / Adjacent / Gap.
</callout>
<callout color="purple_bg">
**Application Record**

Date submitted, portal used, files sent, screening answers given.
</callout>
<callout color="yellow_bg">
**Follow-ups and Contacts**

Recruiter, hiring manager, messages sent and replies, with dates.
</callout>
<callout color="gray_bg">
**Outcome**

What happened, the date, and any lesson for next time.
</callout>
<callout color="gray_bg">
**My Notes**

(For the person's own notes. Claude leaves this empty.)
</callout>
```

## 6. Attaching files

Upload each final PDF with `notion-create-file-upload`, send it with one `curl` POST (form field `file`, plus the returned headers), then set the `CV` or `Cover Letter` property to `[{"type":"file_upload","file_upload":{"id":"<id>"}}]`. If the upload is blocked by the network, tell the person to drag the PDF into the property themselves.
