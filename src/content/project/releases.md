---
title: Releases and security
description: How packages are published and verified, which versions get fixes, and how to report a vulnerability.
---

## Releases

Packages are published from GitHub Actions with npm provenance. Check what you installed with:

```sh
npm audit signatures
```

Each [GitHub release](https://github.com/edgetime-dev/edgetime/releases) carries the package
tarballs and an SPDX SBOM.

## Supported versions

Only the latest minor release of each `@edgetime/*` package receives security fixes.

## Reporting a vulnerability

Report vulnerabilities privately through
[GitHub's private vulnerability reporting](https://github.com/edgetime-dev/edgetime/security/advisories/new).
Do not open a public issue.

Include the affected package and version, what an attacker can do, and the smallest request or
code that shows it. You will get an acknowledgement within three working days and an assessment
within ten. Fixes are released as a patch version and announced in a GitHub security advisory,
with credit to the reporter unless you ask otherwise.

The same contact is published at
[`/.well-known/security.txt`](https://edgetime.dev/.well-known/security.txt).
