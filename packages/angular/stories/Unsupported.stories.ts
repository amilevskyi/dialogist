import { Component, signal } from '@angular/core';
import {
  unsupportedWithCallbackCopy,
  unsupportedWithoutHandlerCopy,
} from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { injectDialog, provideDialogHost } from '../src/index.js';
import {
  CodeBlock,
  DemoLayout,
  DemoOutput,
  EmptyContent,
  StoryHeader,
  withSimulatedUnsupportedEnvironment,
} from './story-utils.js';

const WITH_CALLBACK_CODE = `@Component({
  // ...
  providers: [
    provideDialogHost({
      onUnsupported: (support) => {
        output.set(\`onUnsupported called with: \${JSON.stringify(support)}\`);
      },
    }),
  ],
})
class WithCallbackDemo {
  private readonly dialog = injectDialog();
}`;

const WITHOUT_HANDLER_CODE = `const dialog = injectDialog();

try {
  await dialog.open(EmptyContent);
} catch (error) {
  // thrown because this host has no onUnsupported handler
}`;

const meta: Meta = {
  title: 'Angular/Unsupported',
};

export default meta;

type Story = StoryObj;

// Angular has no synthetic DialogProvider to nest — provideDialogHost()'s
// scoping comes from the DI container instead, so a differently-configured
// host for this one story is a component-level `providers` array. Because
// that array is static class metadata (evaluated once, before any component
// instance exists), the onUnsupported callback reports through this
// module-scoped signal rather than a `this.something` reference.
const callbackOutput = signal(
  'This story simulates a browser without <code>&lt;dialog&gt;.showModal()</code> support to ' +
    'demonstrate the onUnsupported escape hatch — it never opens a real dialog.',
);

@Component({
  selector: 'dg-with-callback-demo',
  standalone: true,
  imports: [DemoLayout, DemoOutput, CodeBlock, StoryHeader],
  providers: [
    provideDialogHost({
      onUnsupported: (support) =>
        callbackOutput.set(`onUnsupported called with: ${JSON.stringify(support)}`),
    }),
  ],
  template: `
    <dg-demo-layout>
      <dg-story-header [title]="title" [subtitle]="subtitle" />
      <button type="button" class="dg-btn dg-btn-outline" (click)="openDialog()">
        Open dialog (simulated unsupported env)
      </button>
      <dg-demo-output label="Status"><span [innerHTML]="output()"></span></dg-demo-output>
      <dg-code-block [code]="code" />
    </dg-demo-layout>
  `,
})
class WithCallbackDemo {
  private readonly dialog = injectDialog();
  readonly output = callbackOutput;
  readonly code = WITH_CALLBACK_CODE;
  readonly title = unsupportedWithCallbackCopy.title;
  readonly subtitle = unsupportedWithCallbackCopy.subtitle;

  openDialog(): void {
    withSimulatedUnsupportedEnvironment(() => {
      void this.dialog.open(EmptyContent);
    });
  }
}

export const WithOnUnsupportedCallback: Story = {
  render: () => ({
    moduleMetadata: { imports: [WithCallbackDemo] },
    template: '<dg-with-callback-demo></dg-with-callback-demo>',
  }),
};

@Component({
  selector: 'dg-without-handler-demo',
  standalone: true,
  imports: [DemoLayout, DemoOutput, CodeBlock, StoryHeader],
  template: `
    <dg-demo-layout>
      <dg-story-header [title]="title" [subtitle]="subtitle" />
      <button type="button" class="dg-btn dg-btn-outline" (click)="openDialog()">
        Open dialog (throws)
      </button>
      <dg-demo-output label="Status">{{ output() }}</dg-demo-output>
      <dg-code-block [code]="code" />
    </dg-demo-layout>
  `,
})
class WithoutHandlerDemo {
  // Resolves the app-wide host from preview.ts's applicationConfig, which
  // has no onUnsupported handler.
  private readonly dialog = injectDialog();
  readonly output = signal(
    'This host has no onUnsupported handler — opening it in an unsupported environment throws.',
  );
  readonly code = WITHOUT_HANDLER_CODE;
  readonly title = unsupportedWithoutHandlerCopy.title;
  readonly subtitle = unsupportedWithoutHandlerCopy.subtitle;

  openDialog(): void {
    withSimulatedUnsupportedEnvironment(() => {
      try {
        void this.dialog.open(EmptyContent);
      } catch (error) {
        this.output.set(`Threw: ${(error as Error).message}`);
      }
    });
  }
}

export const WithoutOnUnsupportedHandler: Story = {
  render: () => ({
    moduleMetadata: { imports: [WithoutHandlerDemo] },
    template: '<dg-without-handler-demo></dg-without-handler-demo>',
  }),
};
