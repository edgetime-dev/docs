# Working on the edgetime docs

This repository is the source of edgetime.dev. See the [README](README.md) for how to run and
deploy it.

## Rules

- Content is the edgetime packages' documented behaviour. Do not describe an option, default or
  export that the package's README and source in
  [edgetime-dev/edgetime](https://github.com/edgetime-dev/edgetime) do not have. Code examples use
  real exports only.
- Package pages under `src/content/packages/` follow that package's README. When a README changes,
  update the page in the same way.
- Every new page is listed in the `sidebar` in `astro.config.mjs`, or it is not reachable.
- Internal links use the site path with a trailing slash, such as `/packages/router/#routing`.
  `pnpm build` fails on a link or anchor that does not resolve.
- Colours come from `src/styles/theme.css`. Edit tokens there, not in components.
- Never name an HTTP route with a trailing `z`; use `/health`, not `/healthz`.
- No secrets, account IDs or tokens in any committed file.

## Checks

Run all of these before handing work back:

```sh
pnpm format
pnpm check-types
pnpm build
```

New dependencies must have been published for three days (`minimumReleaseAge`).
