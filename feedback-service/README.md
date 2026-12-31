# StartDesk feedback service

Receives messages from the Feedback page in StartDesk's Settings, and answers from the page people see after removing StartDesk (`src/app/startdesk/removed/`), and emails them through [Resend](https://resend.com). One file, no dependencies, nothing stored. It is its own Coolify application, beside the site.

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
| `FEEDBACK_FROM` | Optional. The sender, such as `StartDesk <feedback@janton.dev>`, once janton.dev is a verified domain in Resend. Without it, messages come from `onboarding@resend.dev`, which can only write to the address the Resend account was made with, so `FEEDBACK_TO` has to be that address. |

## Limits

10 messages an hour from one address and 90 a day in all, which keeps a flood under the 100 a day that Resend's free plan sends. They are kept in memory, so a restart clears them, and an address is forgotten after its hour. The privacy policy (`src/app/startdesk/privacy/`) says so: change both together.

## Run it here

```
node --test
RESEND_API_KEY=re_... FEEDBACK_TO=you@example.com node server.mjs
```
