import { Component, Input } from '@angular/core';
import { confirmLogoutFixture } from '@dialogist/shared-storybook-config/stories-fixtures/confirm-dialog';
import { backdropCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { injectDialog, injectDialogClose } from '../src/index.js';
import { CodeBlock, DemoLayout, DemoOutput, StoryHeader } from './story-utils.js';

@Component({
  selector: 'dg-backdrop-content',
  standalone: true,
  template: `
    <h2>{{ title }}</h2>
    <p>{{ message }}</p>
    <p class="dg-output">
      closeOnBackdropClick is {{ closeOnBackdropClick ? 'enabled' : 'disabled' }} — try clicking
      outside the dialog.
    </p>
    <div class="dg-actions">
      <button type="button" class="dg-btn dg-btn-outline" (click)="closeDialog()">Close</button>
    </div>
  `,
})
class BackdropContent {
  private readonly close = injectDialogClose<string>();
  readonly title = confirmLogoutFixture.title;
  readonly message = confirmLogoutFixture.message;
  @Input() closeOnBackdropClick = true;

  closeDialog(): void {
    this.close('closed via button');
  }
}

@Component({
  selector: 'dg-backdrop-demo',
  standalone: true,
  imports: [DemoLayout, DemoOutput, CodeBlock, StoryHeader],
  template: `
    <dg-demo-layout>
      <dg-story-header [title]="title" [subtitle]="subtitle" />
      <button type="button" class="dg-btn dg-btn-outline" (click)="handleClick()">
        Open dialog
      </button>
      <dg-demo-output>{{ resultText }}</dg-demo-output>
      <dg-code-block [code]="code" />
    </dg-demo-layout>
  `,
})
class BackdropDemo {
  private readonly dialog = injectDialog();
  @Input() closeOnBackdropClick = true;
  resultText = '(none yet)';
  readonly title = backdropCopy.title;
  readonly subtitle = backdropCopy.subtitle;

  get code(): string {
    return `const dialog = injectDialog();

const value = await dialog.open<string, BackdropContent>(BackdropContent, {
  closeOnBackdropClick: ${this.closeOnBackdropClick},
  className: 'dg-dialog',
  inputs: { closeOnBackdropClick: ${this.closeOnBackdropClick} },
});`;
  }

  async handleClick(): Promise<void> {
    const value = await this.dialog.open<string, BackdropContent>(BackdropContent, {
      closeOnBackdropClick: this.closeOnBackdropClick,
      className: 'dg-dialog',
      inputs: { closeOnBackdropClick: this.closeOnBackdropClick },
    });
    this.resultText = JSON.stringify(value);
  }
}

const meta: Meta<BackdropDemo> = {
  title: 'Angular/Backdrop',
  component: BackdropDemo,
  argTypes: {
    closeOnBackdropClick: { control: 'boolean' },
  },
  args: {
    closeOnBackdropClick: true,
  },
};

export default meta;

type Story = StoryObj<BackdropDemo>;

export const ClickOutsideToClose: Story = {};
