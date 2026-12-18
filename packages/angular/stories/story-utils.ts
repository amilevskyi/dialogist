import { Component, Input } from '@angular/core';

@Component({
  selector: 'dg-demo-layout',
  standalone: true,
  template: '<div class="dg-page dg-stack"><ng-content /></div>',
})
export class DemoLayout {}

/** A story's own title + one-line subtitle, shown above its action button — see `docs-theme.css`'s `.dg-story-header`. */
@Component({
  selector: 'dg-story-header',
  standalone: true,
  template: `
    <div class="dg-story-header">
      <h2 class="dg-story-title">{{ title }}</h2>
      <p class="dg-story-subtitle">{{ subtitle }}</p>
    </div>
  `,
})
export class StoryHeader {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) subtitle!: string;
}

@Component({
  selector: 'dg-demo-output',
  standalone: true,
  template: `
    <div class="dg-output">
      <span class="dg-output-label">{{ label }}</span>
      <p class="dg-output-value"><ng-content /></p>
    </div>
  `,
})
export class DemoOutput {
  @Input() label = 'Result';
}

@Component({
  selector: 'dg-empty-content',
  standalone: true,
  template: '',
})
export class EmptyContent {}

/** A labeled, un-highlighted usage snippet shown on the story's own canvas — see `docs-theme.css`'s `.dg-code-block`. */
@Component({
  selector: 'dg-code-block',
  standalone: true,
  template: `
    <div class="dg-code-card">
      <span class="dg-code-label">Code</span>
      <pre class="dg-code-block"><code>{{ code }}</code></pre>
    </div>
  `,
})
export class CodeBlock {
  @Input({ required: true }) code!: string;
}

/**
 * Simulates an environment without `HTMLDialogElement.showModal()` support by
 * temporarily removing it before calling `open()`. The support check inside
 * `open()` runs synchronously, so the original method is restored immediately
 * after the call — no real dialog is ever opened, and nothing else on the
 * page is affected.
 */
export function withSimulatedUnsupportedEnvironment(run: () => void): void {
  const original = HTMLDialogElement.prototype.showModal;
  // @ts-expect-error simulating an unsupported environment for this story only
  HTMLDialogElement.prototype.showModal = undefined;
  try {
    run();
  } finally {
    HTMLDialogElement.prototype.showModal = original;
  }
}
