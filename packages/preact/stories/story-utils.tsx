import type { ComponentChildren, JSX } from 'preact';
import { useState } from 'preact/hooks';

export function DemoLayout({ children }: { children: ComponentChildren }) {
  return <div className="dg-page dg-stack">{children}</div>;
}

/** A story's own title + one-line subtitle, shown above its action button — see `docs-theme.css`'s `.dg-story-header`. */
export function StoryHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="dg-story-header">
      <h2 className="dg-story-title">{title}</h2>
      <p className="dg-story-subtitle">{subtitle}</p>
    </div>
  );
}

export function DemoButton(props: JSX.HTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className="dg-btn dg-btn-outline" />;
}

export function DemoPrimaryButton(props: JSX.HTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className="dg-btn dg-btn-primary" />;
}

export function DemoOutput({
  children,
  label = 'Result',
}: {
  children: ComponentChildren;
  label?: string;
}) {
  return (
    <div className="dg-output">
      <span className="dg-output-label">{label}</span>
      <p className="dg-output-value">{children}</p>
    </div>
  );
}

/** A labeled, un-highlighted usage snippet shown on the story's own canvas — see `docs-theme.css`'s `.dg-code-block`. */
export function CodeBlock({ code }: { code: string }) {
  return (
    <div className="dg-code-card">
      <span className="dg-code-label">Code</span>
      <pre className="dg-code-block">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function useDemoResult() {
  const [result, setResult] = useState('(none yet)');
  return {
    result,
    setResult: (value: unknown) => setResult(JSON.stringify(value) ?? 'undefined'),
  };
}
