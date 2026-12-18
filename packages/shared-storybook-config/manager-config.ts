import type { API_LayoutCustomisations } from 'storybook/internal/types';
import logoUrl from './assets/logo.png';

// Hides the preview toolbar (zoom/background/viewport icons above the
// canvas), the addon panel (Controls, Actions, Interactions, a11y, etc.),
// and the sidebar (story tree) across every instance — this is a docs site,
// not an interactive component workbench, and navigation/example-browsing is
// handled instead by the shared site header (see `site-header.ts`:
// framework switcher + Examples dropdown), so none of Storybook's own chrome
// adds value for readers here.
export const layoutCustomisations: API_LayoutCustomisations = {
  showToolbar: () => false,
  showPanel: () => false,
  showSidebar: () => false,
};

/**
 * Keeps the browser tab's title fixed at `fixedTitle` across every instance.
 * Storybook's manager runtime sets `document.title` dynamically per the
 * current story/package (via react-helmet internally) every time the
 * selected story changes, which would otherwise override any title we set
 * once at load — so this watches the `<title>` element itself and resets it
 * back whenever Storybook's own code changes it. The re-apply is itself a
 * (no-op, since it matches) mutation when already correct, so this doesn't
 * loop.
 */
function lockDocumentTitle(fixedTitle: string): void {
  const apply = () => {
    if (document.title !== fixedTitle) {
      document.title = fixedTitle;
    }
  };
  apply();
  const titleEl = document.querySelector('title');
  if (titleEl) {
    new MutationObserver(apply).observe(titleEl, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }
}

/** Replaces (or creates) the manager page's `<link rel="icon">` with the Dialogist logo. */
function applyFavicon(): void {
  let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.append(link);
  }
  link.type = 'image/png';
  link.href = logoUrl;
}

/**
 * Applies this product's fixed browser-tab identity (title + favicon) to the
 * manager page — called once from every instance's `manager.ts`, the same
 * shared-chrome pattern as `layoutCustomisations` and `mountSiteHeader`.
 */
export function applySiteIdentity(): void {
  lockDocumentTitle('Dialogist');
  applyFavicon();
}
