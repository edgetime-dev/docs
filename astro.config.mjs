// The edgetime docs: Starlight over MDX in src/content/, built to static files and served by a
// Workers static-assets Worker (wrangler.jsonc).
import starlight from '@astrojs/starlight';
import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
  site: 'https://edgetime.dev',
  trailingSlash: 'always',
  // No image transforms: the default service needs `sharp`, a native dependency the site doesn't
  // otherwise need.
  image: { service: passthroughImageService() },
  integrations: [
    starlight({
      title: 'edgetime',
      logo: { light: './src/assets/mark-light.svg', dark: './src/assets/mark-dark.svg' },
      description:
        'Small TypeScript packages for HTTP services on the Fetch API. They run on Cloudflare Workers, Node, Deno and Bun.',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/edgetime-dev/edgetime' },
      ],
      editLink: { baseUrl: 'https://github.com/edgetime-dev/docs/edit/main/' },
      lastUpdated: true,
      // Prose lives at src/content/ (see content.config.ts). Without this Starlight skips its
      // Markdown transforms (asides, heading anchors) for files outside src/content/docs/.
      markdown: { processedDirs: ['./src/content'] },
      expressiveCode: {
        themes: ['github-dark-dimmed', 'github-light'],
        defaultProps: { frame: 'code' },
        styleOverrides: {
          borderColor: 'var(--et-border)',
          borderRadius: 'calc(var(--et-radius) * 0.8)',
          codeBackground: 'var(--et-card)',
          codeFontFamily: 'var(--sl-font-mono)',
          codeFontSize: '0.8125rem',
          uiFontFamily: 'var(--sl-font)',
          frames: {
            editorBackground: 'var(--et-card)',
            editorActiveTabBackground: 'var(--et-card)',
            editorTabBarBackground: 'var(--et-muted)',
            editorTabBarBorderBottomColor: 'var(--et-border)',
            terminalBackground: 'var(--et-card)',
            terminalTitlebarBackground: 'var(--et-muted)',
            terminalTitlebarBorderBottomColor: 'var(--et-border)',
            frameBoxShadowCssValue: 'none',
            inlineButtonBorder: 'var(--et-border)',
          },
        },
      },
      components: {
        // Match the system unless Light or Dark is chosen.
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        // The title with the page's description muted under it.
        PageTitle: './src/components/PageTitle.astro',
        // The table of contents on a rail, the current entry's stretch in ink.
        TableOfContents: './src/components/TableOfContents.astro',
        // The header's one action, before the GitHub icon.
        SocialIcons: './src/components/SocialIcons.astro',
      },
      // Fonts are self-hosted: the site fetches nothing from a third party.
      customCss: [
        '@fontsource-variable/inter/wght.css',
        '@fontsource/ibm-plex-mono/400.css',
        '@fontsource/ibm-plex-mono/600.css',
        './src/styles/theme.css',
        './src/styles/brand.css',
      ],
      head: [{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' } }],
      // Explicit sidebar: autogenerate expects src/content/docs/. A new page is invisible until it
      // is listed here. Starlight's previous and next links follow this order.
      sidebar: [
        {
          label: 'Start',
          items: [
            { label: 'Introduction', slug: 'start/introduction' },
            { label: 'Quick start', slug: 'start/quick-start' },
            { label: 'Architecture', slug: 'start/architecture' },
            { label: 'Patterns', slug: 'start/patterns' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'How requests are handled', slug: 'guides/behaviour' },
            { label: 'Write an extension', slug: 'guides/extensions' },
            { label: 'Deploy on Workers', slug: 'guides/workers' },
            { label: 'Run on Node', slug: 'guides/node' },
            { label: 'Security defaults', slug: 'guides/security' },
          ],
        },
        {
          label: 'Packages',
          items: [
            { label: 'router', slug: 'packages/router' },
            { label: 'http', slug: 'packages/http' },
            { label: 'middleware', slug: 'packages/middleware' },
            { label: 'auth', slug: 'packages/auth' },
            { label: 'log', slug: 'packages/log' },
            { label: 'config', slug: 'packages/config' },
            { label: 'resilience', slug: 'packages/resilience' },
            { label: 'cloudflare', slug: 'packages/cloudflare' },
            { label: 'node', slug: 'packages/node' },
          ],
        },
        {
          label: 'Project',
          items: [{ label: 'Releases and security', slug: 'project/releases' }],
        },
      ],
    }),
  ],
});
