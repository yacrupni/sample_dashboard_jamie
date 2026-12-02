# Family schedule mockup

A static, interactive front-end demonstration for two fictional children: Alex (5) and Sam (2). It uses a fixed demo date of December 2, 2026. There are no accounts, external libraries, trackers, network requests or real family records.

## Open it

Open `index.html` in a browser. Keep these four files together: `index.html`, `styles.css`, `data.js`, `app.js`. No installation or build is needed.

## Try it

- Review the three most immediate tasks; use “Show all” for the remaining task.
- Open any source link to read the fictional underlying message or invite.
- Switch between This week and Further ahead. Filter by child.
- Move to next week to see recurring school and activities.
- Review the RSVP draft, select a swim time, or mark preparation ready. These only change this tab’s session; refreshing resets them. No messages, reminders, registrations or payments occur.
- Download the sample calendar to compare with a calendar view. The download includes all fixture events for the selected child, across dates, not just the visible week. Import into a temporary test calendar only: it includes fictional events and repeated imports can create duplicates. The export labels events as samples; source previews remain inside the dashboard. This export is not a live calendar subscription.

## Upload to GitHub

Upload the contents of this folder to the root of a repository. To make the mockup viewable as a webpage, enable GitHub Pages under Settings > Pages, select Deploy from a branch, and choose the branch and root folder containing `index.html`. If uploading this folder as a subdirectory, its URL will include `/family-dashboard/`. No deployment has been performed for you.

Only fictional data belongs on a public GitHub Pages site. A real dashboard containing children's schedules needs private hosting, authentication, family access controls and a server-side integration layer.

## File map

- `index.html`: page structure and controls.
- `styles.css`: neutral, responsive layout; mobile breakpoint at 700px.
- `data.js`: fictional sources, events and tasks. Change this to customize the demonstration.
- `app.js`: views, filtering, dialogs, session-only actions and calendar export.

## Where real connections would appear

The header’s “Sources & connections” dialog demonstrates the connection area. A production version would replace its descriptions with account selection, Connect/Disconnect, permissions, last successful sync and visible error states.

1. Gmail: ingest permitted school/activity mail and attachments. Retain original message/thread IDs, exact source URLs, received time and extraction time.
2. Google Calendar: read selected calendars and invites. Retain event IDs, source links, time zone, recurrence rules and cancellation/update timestamps. Publish confirmed events to one shared family calendar. Avoid creating a second copy on each scan.
3. Other sources: supported portal connectors where available; otherwise parent-forwarded messages, copied texts, PDFs and manual notes, retaining the original or a saved reference. Do not imply a connection to every school portal.
4. Work mail: optional and subject to employer rules. Do not copy the entire work inbox into a household service.
5. Event processing: deduplicate across email and calendar; reconcile updates, cancellations and conflicting dates; mark uncertain fields for parent review. Track registration opening separately from closing and from the activity date. Preparation due dates are recommended planning dates, not necessarily school deadlines. Two simultaneous activities for different kids require caregiver coordination, not necessarily cancellation.
6. Tasks: persist owner, due date, completion status, chosen option and approval state in a server-side store. Never treat a button click as a completed external action until the provider returns confirmation. Show pending, failed and confirmed states, with receipts where relevant.
7. Agent: a separate backend or supported agent integration would prepare replies and registrations. Confirm the child, provider, slot, cost, recipient and exact action before sending/submitting/paying. Stop for login, CAPTCHA, waiver or unsupported checkout as needed. Confirm success and create the calendar event only after registration is confirmed.
8. Scheduling: a reliable background service would refresh data and send reminders while the page is closed. This HTML file cannot do either. Record last successful refresh and distinguish “nothing new” from “sync failed.”

Use server-side authorization and a secure credentials store. Never embed API keys, OAuth client secrets, refresh tokens or private source data in public front-end files. Real source links should open the precise authorized Gmail/Calendar item; demo links open in-page fixture previews.

## Scope and validation

This is a conversation aid, not working household automation. It offers weekly and forward views rather than a full calendar editor, chat interface or administrative console. Routine fixtures cover November 30–December 11; selected social, school and registration dates extend into January. It does not claim to contain a complete real school year.

JavaScript syntax and fixture consistency were checked. Interaction logic was exercised in a simulated document environment. Visual browser verification was unavailable because local serving and file-URL preview were blocked; responsive layout and actual browser rendering still need a manual check.
