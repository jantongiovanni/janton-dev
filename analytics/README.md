# Visit counts

[GoatCounter](https://www.goatcounter.com) counts visits to janton.dev. The numbers are at https://stats.janton.dev, behind a login. It is one container with an SQLite file, no cookies, and no script on the site: `src/app/page-counter.ts` sends each page view itself.

It runs as the Coolify service `site-metrics`, made from `compose.yaml` here. Coolify keeps its own copy, so change both.

## Log in

The email is `ADMIN_EMAIL` and the password is `SERVICE_PASSWORD_GOATCOUNTER`, both under the service's Environment Variables in Coolify. They only make the login on the first start: change the password in GoatCounter afterwards, not in Coolify.

## What is and isn't counted

- Every page of the site once per visit to it, including moves between pages, but not jumps to a #section.
- Not the page for people who removed StartDesk, which promises that nothing is sent before they answer.
- Not the StartDesk demo, dev servers, or browsers run by scripts.
- `?ref=` or `?utm_source=` on a link shows up as where visitors came from, such as `https://janton.dev/startdesk?ref=reddit-firefox`. Other parameters are never sent.

The privacy policy (`src/app/startdesk/privacy/`) says what is sent: change both together.
