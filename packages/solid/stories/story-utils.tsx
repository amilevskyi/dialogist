import type { JSX } from 'solid-js';
import { createSignal } from 'solid-js';

export function DemoLayout(props: { children: JSX.Element }) {
  return <div class="dg-page dg-stack">{props.children}</div>;
}

/** A story's own title + one-line subtitle, shown above its action button — see `docs-theme.css`'s `.dg-story-header`. */
export function StoryHeader(props: { title: string; subtitle: string }) {
  return (
    <div class="dg-story-header">
      <h2 class="dg-story-title">{props.title}</h2>
      <p class="dg-story-subtitle">{props.subtitle}</p>
    </div>
  );
}

export function DemoButton(props: JSX.HTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} class="dg-btn dg-btn-outline" />;
}

export function DemoPrimaryButton(props: JSX.HTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} class="dg-btn dg-btn-primary" />;
}

export function DemoOutput(props: { children: JSX.Element; label?: string }) {
  return (
    <div class="dg-output">
      <span class="dg-output-label">{props.label ?? 'Result'}</span>
      <p class="dg-output-value">{props.children}</p>
    </div>
  );
}

/** A labeled, un-highlighted usage snippet shown on the story's own canvas — see `docs-theme.css`'s `.dg-code-block`. */
export function CodeBlock(props: { code: string }) {
  return (
    <div class="dg-code-card">
      <span class="dg-code-label">Code</span>
      <pre class="dg-code-block">
        <code>{props.code}</code>
      </pre>
    </div>
  );
}

export function useDemoResult() {
  const [result, setResult] = createSignal('(none yet)');
  return {
    result,
    setResult: (value: unknown) => setResult(JSON.stringify(value) ?? 'undefined'),
  };
}
