# StartDesk feedback service

Receives messages from the Feedback page in StartDesk's Settings, and answers from the page people see after removing StartDesk (`src/app/startdesk/removed/`), and emails them through [Resend](https://resend.com). It also saves the addresses people leave on the StartDesk page to hear when it's ready for Firefox (`src/app/startdesk/notify/`) to a list in Resend. One file, no dependencies, nothing stored here. It is its own Coolify application, beside the site.

## Set up

1. In Resend, make an API key with **Sending access**.
2. In Coolify, add an application from this repository:
   - Build pack **Dockerfile**, base directory `/feedback-service`, port `3000`.
   - Domain `https://janton.dev/api/feedback`. The site keeps `https://janton.dev`; the longer path wins.
   - Environment variables from the table below.
3. Open `https://janton.dev/api/feedback`. It answers `{"ok":true}`.

| Variable | |
|---|---|
| `RESEND_API_KEY` | Required. The key from step 1. |
| `FEEDBACK_TO` | Required. Where messages go. |
| `FIREFOX_SEGMENT_ID` | Optional. The list Firefox sign-ups go on, see below. Without it, each sign-up is emailed to `FEEDBACK_TO` instead. |
| `FEEDBACK_FROM` | Optional. The sender, such as `StartDesk <feedback@janton.dev>`, once janton.dev is a verified domain in Resend. Without it, messages come from `onboarding@resend.dev`, which can only write to the address the Resend account was made with, so `FEEDBACK_TO` has to be that address. |

## The Firefox list

1. In Resend, under Segments, make one called `Firefox launch`, and copy its ID from its menu into `FIREFOX_SEGMENT_ID`.
2. A key with Sending access can't save contacts, so make one with **Full access** and put it in `RESEND_API_KEY`. Redeploy, then delete the old key.
3. Leave an address on the page and look for it in the segment. An address that can't be saved is emailed to `FEEDBACK_TO`, with a note to add it by hand, and the reason is in the service's log.

When Firefox approves StartDesk:

1. Put its link in `STORE_LINKS` (`src/app/startdesk/startdesk-content.ts`), which also takes the form off the page.
2. Verify janton.dev as a domain in Resend, if it isn't yet: Resend only writes to other people from a verified domain.
3. Send the segment one Broadcast, with Resend's unsubscribe link in it.
4. Delete the contacts, as the form and the privacy policy promise, and unset `FIREFOX_SEGMENT_ID`.

## Limits

10 messages an hour from one address and 90 a day in all, which keeps a flood under the 100 a day that Resend's free plan sends. They are kept in memory, so a restart clears them, and an address is forgotten after its hour. Firefox sign-ups have their own: 10 an hour from one address and 500 a day, since Resend's free plan holds 1,000 contacts. The privacy policy (`src/app/startdesk/privacy/`) says so: change both together.

## Run it here

```
node --test
RESEND_API_KEY=re_... FEEDBACK_TO=you@example.com node server.mjs
```
