/// <reference path="./assets.d.ts" />
/*
 * A small, framework-agnostic site header mounted once per preview iframe
 * (via a module-level side-effect call in every package's `preview.ts(x)`),
 * not via per-framework decorators — it's static chrome (plain links), so
 * there's nothing framework-specific to render. Shows the logo + "Dialogist"
 * on the left, a menu to switch between every adapter's own Storybook
 * instance, and an "Examples" dropdown built at runtime from the current
 * instance's own `index.json` (Storybook's generated story index), so newly
 * added stories show up automatically with no change here.
 */
import logoUrl from './assets/logo.png';

export interface DialogistFramework {
  key: string;
  label: string;
  /** Local dev port, matching `.storybook/main.ts`'s `storybook dev -p <port>` and CLAUDE.md's GitHub Pages convention. */
  port: number;
  /** Simple Icons (simpleicons.org) slug for the framework's brand mark. `core` has no framework of its own, so it gets the plain JavaScript logo instead, standing in for "vanilla JS". */
  icon: string;
  /** The icon's official brand hex color (no leading '#'), passed straight through to the Simple Icons CDN. */
  iconColor: string;
}

export const DIALOGIST_FRAMEWORKS: DialogistFramework[] = [
  { key: 'core', label: 'Core', port: 6006, icon: 'javascript', iconColor: 'F7DF1E' },
  { key: 'react', label: 'React', port: 6007, icon: 'react', iconColor: '61DAFB' },
  { key: 'preact', label: 'Preact', port: 6008, icon: 'preact', iconColor: '673AB8' },
  { key: 'vue', label: 'Vue', port: 6009, icon: 'vuedotjs', iconColor: '4FC08D' },
  { key: 'svelte', label: 'Svelte', port: 6010, icon: 'svelte', iconColor: 'FF3E00' },
  { key: 'solid', label: 'Solid', port: 6011, icon: 'solid', iconColor: '2C4F7C' },
  { key: 'angular', label: 'Angular', port: 6012, icon: 'angular', iconColor: 'DD0031' },
];

const SIMPLE_ICONS_CDN = 'https://cdn.simpleicons.org';

/** A brand-colored icon loaded from the Simple Icons CDN. Fails silently (just removes itself) if the CDN can't be reached — the link's label text alone is still fully usable. */
function createBrandIcon(slug: string, color: string): HTMLImageElement {
  const img = document.createElement('img');
  img.className = 'dg-nav-icon';
  img.src = `${SIMPLE_ICONS_CDN}/${slug}/${color}`;
  img.alt = '';
  img.width = 14;
  img.height = 14;
  img.loading = 'lazy';
  img.addEventListener('error', () => img.remove(), { once: true });
  return img;
}

/**
 * GitHub's own mark has no real brand *color* — it's monochrome black/white
 * — so instead of a flat hex (which would vanish against a dark background),
 * this fetches the raw SVG from the Simple Icons CDN and swaps its `fill`
 * for `currentColor`, letting it inherit the surrounding `.dg-nav-link`'s
 * (already theme-aware) text color in both light and dark mode.
 */
async function createMonoIcon(slug: string): Promise<SVGElement | null> {
  try {
    const response = await fetch(`${SIMPLE_ICONS_CDN}/${slug}`);
    if (!response.ok) {
      return null;
    }
    const svgText = (await response.text()).replace(/fill="#[0-9a-fA-F]+"/, 'fill="currentColor"');
    const svg = new DOMParser().parseFromString(svgText, 'image/svg+xml').documentElement;
    if (!(svg instanceof SVGElement)) {
      return null;
    }
    svg.classList.add('dg-nav-icon');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    return svg;
  } catch {
    return null;
  }
}

const PRODUCTION_BASE = 'https://amilevskyi.github.io/dialogist';
const PORTAL_DEV_URL = 'http://localhost:6100';

function isProductionHost(): boolean {
  return typeof location !== 'undefined' && location.hostname.endsWith('github.io');
}

function frameworkHref(key: string): string {
  const production = isProductionHost();
  if (key === 'docs-portal') {
    return production ? PRODUCTION_BASE : PORTAL_DEV_URL;
  }
  const framework = DIALOGIST_FRAMEWORKS.find((candidate) => candidate.key === key);
  if (!framework) {
    throw new Error(`Unknown dialogist framework key: ${key}`);
  }
  return production ? `${PRODUCTION_BASE}/${key}` : `http://localhost:${framework.port}`;
}

interface StoryIndexEntry {
  id: string;
  name: string;
  title: string;
  type: string;
}

interface StoryIndex {
  entries: Record<string, StoryIndexEntry>;
}

/**
 * Reads this instance's own generated story index (served at `/index.json`
 * by both `storybook dev` and `build-storybook`) and groups story entries by
 * their `title` (one group per `*.stories.*` file). Falls back to an empty
 * map if the index can't be fetched, so the Examples menu just disappears
 * instead of showing broken links.
 */
async function fetchExampleGroups(): Promise<Map<string, StoryIndexEntry[]>> {
  const groups = new Map<string, StoryIndexEntry[]>();
  try {
    const response = await fetch('./index.json');
    if (!response.ok) {
      return groups;
    }
    const index: StoryIndex = await response.json();
    for (const entry of Object.values(index.entries)) {
      if (entry.type !== 'story') {
        continue;
      }
      const list = groups.get(entry.title) ?? [];
      list.push(entry);
      groups.set(entry.title, list);
    }
  } catch {
    // No index.json reachable from here — leave the Examples menu empty.
  }
  return groups;
}

/** Deep-links to a story in *this* instance's own manager, not a composed one — always a full, absolute `/?path=...` URL, since a relative href would resolve against `/iframe.html` instead of the manager's own root. */
function storyHref(storyId: string): string {
  return new URL(`/?path=/story/${storyId}`, location.origin).toString();
}

/**
 * Switches the manager to a different story in *this same instance* without
 * a full page reload. A plain `<a target="_top">` click would otherwise
 * reload the whole manager app (re-fetching and re-rendering the entire
 * Storybook UI) just to pick a different story in it — needlessly, since
 * Storybook's own manager router is a client-side SPA router that already
 * has to handle the browser's Back/Forward buttons via `popstate`, so
 * replaying that same event ourselves after a `history.pushState` lets it
 * pick up the new story in place. Falls back to a real navigation when the
 * top window isn't this instance's own manager (e.g. this instance is
 * showing up nested inside `docs-portal`'s Storybook Composition) — that
 * case genuinely is a different app at a different origin, so there's no
 * in-place switch to do.
 */
function navigateToStory(storyId: string): void {
  const top = window.top ?? window;
  const href = storyHref(storyId);
  if (top.location.origin === location.origin) {
    top.history.pushState(null, '', href);
    top.dispatchEvent(new PopStateEvent('popstate'));
  } else {
    top.location.href = href;
  }
}

/**
 * Storybook wraps non-`fullscreen` stories' `<body>` in `sb-main-padded`,
 * which adds its own `padding` (historically `1rem`) around the whole
 * preview — including our header, which would otherwise sit inset from the
 * real viewport edges instead of flush against them, and leave a gap above
 * it once it's stuck via `position: sticky`. This cancels that padding for
 * the header specifically (negative margin + matching width, the standard
 * "full bleed" trick) by reading the *actual* computed padding rather than
 * hardcoding `1rem`, so it keeps working if Storybook ever changes it.
 * Since the preview iframe persists across story navigation (this module
 * only runs once per iframe load) and different stories can set different
 * `parameters.layout` — toggling `<body>` between `sb-main-padded` and
 * `sb-main-fullscreen` without a reload — a `MutationObserver` re-measures
 * on every `class` change instead of computing this just once.
 */
function bleedThroughBodyPadding(header: HTMLElement): void {
  const apply = () => {
    const bodyStyle = getComputedStyle(document.body);
    const left = Number.parseFloat(bodyStyle.paddingLeft) || 0;
    const right = Number.parseFloat(bodyStyle.paddingRight) || 0;
    const top = Number.parseFloat(bodyStyle.paddingTop) || 0;
    header.style.margin = `-${top}px -${right}px 0 -${left}px`;
    header.style.width = `calc(100% + ${left + right}px)`;
  };
  apply();
  new MutationObserver(apply).observe(document.body, {
    attributes: true,
    attributeFilter: ['class'],
  });
}

export function mountSiteHeader(current: string): void {
  if (typeof document === 'undefined' || document.getElementById('dg-site-header')) {
    return;
  }

  const header = document.createElement('header');
  header.id = 'dg-site-header';
  header.className = 'dg-header';

  const inner = document.createElement('div');
  inner.className = 'dg-header-inner';

  const brand = document.createElement('a');
  brand.className = 'dg-header-brand';
  brand.href = frameworkHref('docs-portal');
  brand.target = '_top';

  const brandLogo = document.createElement('img');
  brandLogo.className = 'dg-header-logo';
  brandLogo.src = logoUrl;
  brandLogo.alt = '';
  brandLogo.width = 28;
  brandLogo.height = 28;

  brand.append(brandLogo, document.createTextNode('Dialogist'));

  const nav = document.createElement('nav');
  nav.className = 'dg-header-nav';
  nav.setAttribute('aria-label', 'Frameworks');
  for (const framework of DIALOGIST_FRAMEWORKS) {
    const link = document.createElement('a');
    link.className = 'dg-nav-link';
    link.href = frameworkHref(framework.key);
    link.target = '_top';
    link.append(
      createBrandIcon(framework.icon, framework.iconColor),
      document.createTextNode(framework.label),
    );
    if (framework.key === current) {
      link.setAttribute('aria-current', 'page');
    }
    nav.append(link);
  }

  const examplesWrapper = document.createElement('div');
  examplesWrapper.className = 'dg-header-examples';

  const examplesToggle = document.createElement('button');
  examplesToggle.type = 'button';
  examplesToggle.className = 'dg-nav-link dg-examples-toggle';
  examplesToggle.textContent = 'Examples';
  examplesToggle.setAttribute('aria-expanded', 'false');

  const examplesMenu = document.createElement('div');
  examplesMenu.className = 'dg-examples-menu';

  examplesToggle.addEventListener('click', () => {
    const open = examplesWrapper.classList.toggle('dg-examples-open');
    examplesToggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (event) => {
    if (!examplesWrapper.contains(event.target as Node)) {
      examplesWrapper.classList.remove('dg-examples-open');
      examplesToggle.setAttribute('aria-expanded', 'false');
    }
  });

  examplesWrapper.append(examplesToggle, examplesMenu);

  const github = document.createElement('a');
  github.className = 'dg-nav-link';
  github.href = 'https://github.com/amilevskyi/dialogist';
  github.target = '_blank';
  github.rel = 'noreferrer';
  github.append(document.createTextNode('GitHub ↗'));

  const leftGroup = document.createElement('div');
  leftGroup.className = 'dg-header-group dg-header-group-left';
  leftGroup.append(brand, nav);

  const rightGroup = document.createElement('div');
  rightGroup.className = 'dg-header-group dg-header-group-right';
  rightGroup.append(examplesWrapper, github);

  inner.append(leftGroup, rightGroup);
  header.append(inner);
  document.body.prepend(header);

  bleedThroughBodyPadding(header);

  void createMonoIcon('github').then((icon) => {
    if (icon) {
      github.prepend(icon);
    }
  });

  void fetchExampleGroups().then((groups) => {
    if (groups.size === 0) {
      examplesWrapper.remove();
      return;
    }
    for (const [title, entries] of groups) {
      const groupTitle = document.createElement('p');
      groupTitle.className = 'dg-examples-group-title';
      groupTitle.textContent = title;
      examplesMenu.append(groupTitle);
      for (const entry of entries) {
        const link = document.createElement('a');
        link.className = 'dg-examples-link';
        link.href = storyHref(entry.id);
        link.textContent = entry.name;
        link.addEventListener('click', (event) => {
          // A modified click (ctrl/cmd/shift/middle-click) means "open in a
          // new tab/window" — leave that to the browser's native handling
          // instead of hijacking it into an in-place story switch.
          if (
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }
          event.preventDefault();
          navigateToStory(entry.id);
          examplesWrapper.classList.remove('dg-examples-open');
          examplesToggle.setAttribute('aria-expanded', 'false');
        });
        examplesMenu.append(link);
      }
    }
  });
}
