/// <reference path="../../shared-storybook-config/assets.d.ts" />
import logoUrl from '@dialogist/shared-storybook-config/assets/logo.png';
import type { Meta, StoryObj } from '@storybook/html-vite';

const meta: Meta = {
  title: 'Welcome',
  parameters: {
    // This portal only composes other Storybook instances (see the sidebar
    // refs); it has no component stories of its own beyond this landing page.
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj;

interface PackageCard {
  name: string;
  tagline: string;
  status: 'ready' | 'planned';
  /** First story id + ref key to deep-link into, once it has a Storybook. */
  firstStory?: { storyId: string; refId: string };
}

const PACKAGES: PackageCard[] = [
  {
    name: '@dialogist/core',
    tagline:
      'Framework-agnostic dialog host: lifecycle, backdrop/escape handling, close animations. Zero dependencies.',
    status: 'ready',
    firstStory: { storyId: 'core-basicusage--default', refId: 'core' },
  },
  {
    name: '@dialogist/react',
    tagline: 'React adapter: a DialogProvider plus a useDialog() hook.',
    status: 'ready',
    firstStory: { storyId: 'react-basicusage--default', refId: 'react' },
  },
  {
    name: '@dialogist/preact',
    tagline:
      'Preact adapter: a DialogProvider plus a useDialog() hook, same shape as React\u2019s.',
    status: 'ready',
    firstStory: { storyId: 'preact-basicusage--default', refId: 'preact' },
  },
  {
    name: '@dialogist/vue',
    tagline:
      'Vue adapter: a DialogProvider plus a useDialog() composable, same shape as React\u2019s.',
    status: 'ready',
    firstStory: { storyId: 'vue-basicusage--default', refId: 'vue' },
  },
  {
    name: '@dialogist/svelte',
    tagline:
      'Svelte adapter: a DialogProvider plus a useDialog() composable, same shape as React\u2019s.',
    status: 'ready',
    firstStory: { storyId: 'svelte-basicusage--default', refId: 'svelte' },
  },
  {
    name: '@dialogist/solid',
    tagline: 'Solid adapter: a DialogProvider plus a useDialog() hook, same shape as React\u2019s.',
    status: 'ready',
    firstStory: { storyId: 'solid-basicusage--default', refId: 'solid' },
  },
  {
    name: '@dialogist/angular',
    tagline:
      'Angular adapter: provideDialogHost() + injectDialog(), using DI scoping instead of a DialogProvider component.',
    status: 'ready',
    firstStory: { storyId: 'angular-basicusage--default', refId: 'angular' },
  },
];

/**
 * Navigates the top-level Storybook manager window to a specific story in a
 * composed ref (Storybook Composition routes stories via `?path=` + `refId=`
 * query params on the manager's own URL, not the iframe's). We only touch
 * `search`, never `pathname`, so this works the same whether the portal is
 * served from a dev server root or a GitHub Pages subpath.
 */
function openComposedStory(storyId: string, refId: string): void {
  const top = window.top ?? window;
  const url = new URL(top.location.href);
  url.search = `?path=/story/${storyId}&refId=${refId}`;
  top.location.href = url.toString();
}

function renderPackageCard(pkg: PackageCard): HTMLElement {
  const card = document.createElement('div');
  card.className = 'dg-card';

  const title = document.createElement('h3');
  title.className = 'dg-card-title';
  title.textContent = pkg.name;

  const tagline = document.createElement('p');
  tagline.className = 'dg-card-desc';
  tagline.textContent = pkg.tagline;

  card.append(title, tagline);

  if (pkg.status === 'ready' && pkg.firstStory) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'dg-btn dg-btn-primary';
    button.textContent = 'View docs →';
    const { storyId, refId } = pkg.firstStory;
    button.addEventListener('click', () => openComposedStory(storyId, refId));
    card.append(button);
  } else {
    const badge = document.createElement('span');
    badge.className = 'dg-badge';
    badge.textContent = 'Planned — not yet implemented';
    card.append(badge);
  }

  return card;
}

export const Index: Story = {
  render: () => {
    const page = document.createElement('div');
    page.className = 'dg-page';

    const container = document.createElement('div');
    container.className = 'dg-container';

    container.innerHTML = `
      <div class="dg-welcome-brand">
        <img class="dg-welcome-logo" src="${logoUrl}" alt="" />
        <span class="dg-welcome-wordmark">Dialogist</span>
      </div>
      <p class="dg-eyebrow">Documentation</p>
      <h1 class="dg-title">dialogist</h1>
      <p class="dg-lead">
        <code>await</code>-able dialogs for the web — open a dialog, get a promise, resolve it with
        whatever the user decided. Built on the native <code>&lt;dialog&gt;</code> element and
        <code>Promise.withResolvers()</code>, with nothing to polyfill.
      </p>
      <p class="dg-lead">
        This portal composes the independently built &amp; deployed Storybook for each
        <code>dialogist</code> package — pick one below, or from the sidebar.
        <a class="dg-link" href="https://github.com/amilevskyi/dialogist" target="_blank" rel="noreferrer">
          View source on GitHub ↗
        </a>
      </p>
    `;

    const grid = document.createElement('div');
    grid.className = 'dg-grid';
    grid.append(...PACKAGES.map(renderPackageCard));

    container.append(grid);
    page.append(container);
    return page;
  },
};
