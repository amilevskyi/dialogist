export interface DemoLayout {
  container: HTMLDivElement;
  button: HTMLButtonElement;
  output: HTMLDivElement;
}

/** A story's own title + one-line subtitle, shown above its action button — see `docs-theme.css`'s `.dg-story-header`. */
export function createStoryHeader(title: string, subtitle: string): HTMLDivElement {
  const header = document.createElement('div');
  header.className = 'dg-story-header';

  const titleEl = document.createElement('h2');
  titleEl.className = 'dg-story-title';
  titleEl.textContent = title;

  const subtitleEl = document.createElement('p');
  subtitleEl.className = 'dg-story-subtitle';
  subtitleEl.textContent = subtitle;

  header.append(titleEl, subtitleEl);
  return header;
}

/** A labeled result/status section — see `docs-theme.css`'s `.dg-output`. */
export function createDemoOutput(label: string, initialValue: string): HTMLDivElement {
  const output = document.createElement('div');
  output.className = 'dg-output';

  const labelEl = document.createElement('span');
  labelEl.className = 'dg-output-label';
  labelEl.textContent = label;

  const valueEl = document.createElement('p');
  valueEl.className = 'dg-output-value';
  valueEl.textContent = initialValue;

  output.append(labelEl, valueEl);
  return output;
}

export function createDemoLayout(
  buttonLabel: string,
  title: string,
  subtitle: string,
  outputLabel = 'Result',
  initialValue = '(none yet)',
): DemoLayout {
  const container = document.createElement('div');
  container.className = 'dg-page dg-stack';

  const header = createStoryHeader(title, subtitle);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'dg-btn dg-btn-outline';
  button.textContent = buttonLabel;

  const output = createDemoOutput(outputLabel, initialValue);

  container.append(header, button, output);

  return { container, button, output };
}

export function renderResult(output: HTMLElement, value: unknown): void {
  setOutputValue(output, JSON.stringify(value) ?? 'undefined');
}

export function setOutputValue(output: HTMLElement, text: string): void {
  const valueEl = output.querySelector('.dg-output-value');
  if (valueEl) {
    valueEl.textContent = text;
  }
}

/** Replaces a result/status value with a mix of plain text and inline `<code>` spans. */
export function setOutputNodes(output: HTMLElement, ...nodes: (string | Node)[]): void {
  const valueEl = output.querySelector('.dg-output-value');
  if (!valueEl) {
    return;
  }
  valueEl.replaceChildren(
    ...nodes.map((node) => (typeof node === 'string' ? document.createTextNode(node) : node)),
  );
}

/** An inline `<code>` span, for mixing into `setOutputNodes`. */
export function createInlineCode(text: string): HTMLElement {
  const code = document.createElement('code');
  code.textContent = text;
  return code;
}

/** A labeled, un-highlighted usage snippet shown on the story's own canvas — see `docs-theme.css`'s `.dg-code-block`. */
export function createCodeBlock(code: string): HTMLDivElement {
  const card = document.createElement('div');
  card.className = 'dg-code-card';

  const label = document.createElement('span');
  label.className = 'dg-code-label';
  label.textContent = 'Code';

  const pre = document.createElement('pre');
  pre.className = 'dg-code-block';
  const codeEl = document.createElement('code');
  codeEl.textContent = code;
  pre.append(codeEl);

  card.append(label, pre);
  return card;
}
