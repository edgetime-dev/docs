---
title: Quick start
description: Install the router, write a first service, and serve it on Cloudflare Workers, Node, Deno or Bun.
---

## Install

Start with the router and the HTTP building blocks; add other packages when you need them.

```sh
npm install @edgetime/router @edgetime/http
```

## Write the routes

Keep the routes in a module that imports nothing from a platform. Each runtime then gets a small
entry file that serves them.

```ts
// src/app.ts
import { errorHandler, readJson } from '@edgetime/http';
import { Router } from '@edgetime/router';

export const app = new Router()
  .get('/health', (c) => c.json({ status: 'ok' }))
  .get('/hello/:name', (c) => c.text(`Hello, ${c.params.name}`))
  .post('/echo', async (c) => {
    const body = await readJson(c.req, { limit: 16 * 1024 });
    return c.json({ received: body }, 201);
  })
  .onError(errorHandler());
```

`app.fetch(request, env?, ctx?)` never rejects and always resolves to a `Response`. A path that
is not registered gets `404`; one registered under another method gets `405` with `Allow`.
A body over the limit gets `413` and malformed JSON `400`. `errorHandler()` renders every error as [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457)
problem details.

## Serve it

### Cloudflare Workers

```ts
// src/index.ts
import { app } from './app.ts';

export default { fetch: app.fetch } satisfies ExportedHandler;
```

```jsonc
// wrangler.jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "my-service",
  "main": "src/index.ts",
  "compatibility_date": "2026-11-27"
}
```

```sh
npx wrangler dev
```

The router passes `env` and `ctx` through to handlers as `c.env` and `c.ctx`. See
[Deploy on Workers](/guides/workers/) for bindings and the composition root.

### Node

```sh
npm install @edgetime/node
```

```ts
// src/server.ts
import { serve } from '@edgetime/node';
import { app } from './app.ts';

const server = await serve(app.fetch, { port: 3000, env: {} });
process.once('SIGTERM', async () => process.exit((await server.shutdown()) ? 0 : 1));
```

```sh
node src/server.ts
```

Node 24.13 runs TypeScript sources directly. See [Run on Node](/guides/node/).

### Deno and Bun

Both serve fetch handlers natively. Pass only the request, since their second argument is not an
`env`:

```ts
// Deno
Deno.serve((request) => app.fetch(request));

// Bun
Bun.serve({ fetch: (request) => app.fetch(request) });
```

## Next

- Add the middleware most services want: [`requestId()`, `accessLog()` and
  `secureHeaders()`](/packages/middleware/).
- Type the app's `env` and `vars`, and read dependencies through
  [providers](/packages/router/#composition-and-dependencies).
- Read [Architecture](/start/architecture/) for how the packages fit together.
