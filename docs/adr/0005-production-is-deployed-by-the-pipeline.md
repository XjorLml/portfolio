# 5. Production is deployed by the pipeline, after the checks

Date: 22 Dec 2026
Status: in force

## Context

The site is on Vercel, and the repository was connected to it through Vercel's GitHub integration. That integration deploys every push by itself: `main` to production, any other branch to a preview. CI ran beside it on GitHub Actions and could not stop a deploy. A push to `main` that failed its checks still went live.

There were two ways to tie the two together:

1. Keep Vercel's deploys and protect `main` on GitHub, so that only checked code can be merged.
2. Deploy from the pipeline itself, after the checks.

## Decision

The second, chosen by the owner.

- The `deploy` job in `.github/workflows/ci.yml` runs only on `main` and only after the check job passes. It builds on the runner with `vercel build` and uploads that build with `vercel deploy --prebuilt --prod`.
- `vercel.json` turns Vercel's automatic deploys off for `main`. The other branches keep their previews from Vercel, which costs no pipeline code.
- The job reads a Vercel token and two ids from the repository's secrets, and stops with a message if one is missing.

## Consequences

- Nothing reaches production without passing lint, types, the unit tests, the build and the smoke test.
- A Vercel token is kept in GitHub. It should be limited to this project, and replaced if it leaks or expires. While it is missing or expired, production stops updating and the job says why.
- A push to `main` builds the site twice: once for the checks, once for the deploy.
- The production build runs on GitHub's runner, not on Vercel. The commit in the footer comes from git in the checkout.
- A preview is not gated: Vercel builds it whether or not the checks pass.
