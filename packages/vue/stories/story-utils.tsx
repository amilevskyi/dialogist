import { defineComponent, type PropType, ref } from 'vue';

// Plain functions receiving JSX children as a `children` prop (React-style)
// isn't how Vue's JSX works: children passed between a component's JSX tags
// compile down to the default *slot*, not a prop, so these are declared with
// `defineComponent` + `setup(props, { slots })` — the same shape as the
// adapter's own `DialogProvider` — rather than reading `props.children`.

export const DemoLayout = defineComponent({
  name: 'DemoLayout',
  setup(_props, { slots }) {
    return () => <div class="dg-page dg-stack">{slots.default?.()}</div>;
  },
});

/** A story's own title + one-line subtitle, shown above its action button — see `docs-theme.css`'s `.dg-story-header`. */
export const StoryHeader = defineComponent({
  name: 'StoryHeader',
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
  },
  setup(props) {
    return () => (
      <div class="dg-story-header">
        <h2 class="dg-story-title">{props.title}</h2>
        <p class="dg-story-subtitle">{props.subtitle}</p>
      </div>
    );
  },
});

export const DemoButton = defineComponent({
  name: 'DemoButton',
  props: {
    onClick: { type: Function as PropType<() => void>, required: true },
  },
  setup(props, { slots }) {
    return () => (
      <button type="button" class="dg-btn dg-btn-outline" onClick={props.onClick}>
        {slots.default?.()}
      </button>
    );
  },
});

export const DemoPrimaryButton = defineComponent({
  name: 'DemoPrimaryButton',
  props: {
    onClick: { type: Function as PropType<() => void>, required: true },
  },
  setup(props, { slots }) {
    return () => (
      <button type="button" class="dg-btn dg-btn-primary" onClick={props.onClick}>
        {slots.default?.()}
      </button>
    );
  },
});

export const DemoOutput = defineComponent({
  name: 'DemoOutput',
  props: {
    label: { type: String, default: 'Result' },
  },
  setup(props, { slots }) {
    return () => (
      <div class="dg-output">
        <span class="dg-output-label">{props.label}</span>
        <p class="dg-output-value">{slots.default?.()}</p>
      </div>
    );
  },
});

/** A labeled, un-highlighted usage snippet shown on the story's own canvas — see `docs-theme.css`'s `.dg-code-block`. */
export const CodeBlock = defineComponent({
  name: 'CodeBlock',
  props: {
    code: { type: String, required: true },
  },
  setup(props) {
    return () => (
      <div class="dg-code-card">
        <span class="dg-code-label">Code</span>
        <pre class="dg-code-block">
          <code>{props.code}</code>
        </pre>
      </div>
    );
  },
});

export function useDemoResult() {
  const result = ref('(none yet)');

  function setResult(value: unknown): void {
    result.value = JSON.stringify(value) ?? 'undefined';
  }

  return { result, setResult };
}
