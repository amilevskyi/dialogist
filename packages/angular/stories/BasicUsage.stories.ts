import { Component } from '@angular/core';
import { confirmDeleteFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';
import { basicUsageCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { injectDialog, injectDialogClose } from '../src/index.js';
import { CodeBlock, DemoLayout, DemoOutput, StoryHeader } from './story-utils.js';

const CODE = `const dialog = injectDialog();

const confirmed = await dialog.open<boolean, ConfirmDeleteContent>(ConfirmDeleteContent, {
  className: 'dg-dialog',
});`;

@Component({
  selector: 'dg-confirm-delete-content',
  standalone: true,
  template: `
    <h2>{{ title }}</h2>
    <p>{{ message }}</p>
    <div class="dg-actions">
      <button type="button" class="dg-btn dg-btn-outline" (click)="cancel()">
        {{ cancelLabel }}
      </button>
      <button type="button" class="dg-btn dg-btn-primary" (click)="confirm()">
        {{ confirmLabel }}
      </button>
    </div>
  `,
})
class ConfirmDeleteContent {
  private readonly close = injectDialogClose<boolean>();
  readonly title = confirmDeleteFixture.title;
  readonly message = confirmDeleteFixture.message;
  readonly cancelLabel = confirmDeleteFixture.cancelLabel;
  readonly confirmLabel = confirmDeleteFixture.confirmLabel;

  cancel(): void {
    this.close(false);
  }

  confirm(): void {
    this.close(true);
  }
}

@Component({
  selector: 'dg-basic-usage-demo',
  standalone: true,
  imports: [DemoLayout, DemoOutput, CodeBlock, StoryHeader],
  template: `
    <dg-demo-layout>
      <dg-story-header [title]="title" [subtitle]="subtitle" />
      <button type="button" class="dg-btn dg-btn-outline" (click)="handleClick()">
        Delete item…
      </button>
      <dg-demo-output>{{ resultText }}</dg-demo-output>
      <dg-code-block [code]="code" />
    </dg-demo-layout>
  `,
})
class BasicUsageDemo {
  private readonly dialog = injectDialog();
  resultText = '(none yet)';
  readonly code = CODE;
  readonly title = basicUsageCopy.title;
  readonly subtitle = basicUsageCopy.subtitle;

  async handleClick(): Promise<void> {
    const confirmed = await this.dialog.open<boolean, ConfirmDeleteContent>(ConfirmDeleteContent, {
      className: 'dg-dialog',
    });
    this.resultText = JSON.stringify(confirmed);
  }
}

const meta: Meta<BasicUsageDemo> = {
  title: 'Angular/BasicUsage',
  component: BasicUsageDemo,
};

export default meta;

type Story = StoryObj<BasicUsageDemo>;

export const Default: Story = {};
