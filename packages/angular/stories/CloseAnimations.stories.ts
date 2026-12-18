import { Component, Input } from '@angular/core';
import { closeAnimationsCopy } from '@dialogist/shared-storybook-config/stories-fixtures/story-copy';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { injectDialog, injectDialogClose } from '../src/index.js';
import { CodeBlock, DemoLayout, DemoOutput, StoryHeader } from './story-utils.js';

const STYLE_ID = 'dialogist-angular-close-animations-demo-style';

function ensureDemoStyles(): void {
  if (document.getElementById(STYLE_ID)) {
    return;
  }
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    dialog.dialogist-animated {
      opacity: 1;
      transform: translateY(0) scale(1);
      transition: opacity 200ms ease, transform 200ms ease;

      @starting-style {
        opacity: 0;
        transform: translateY(16px) scale(0.98);
      }
    }
    dialog.dialogist-animated[data-state="closing"] {
      opacity: 0;
      transform: translateY(16px) scale(0.98);
    }
    dialog.dialogist-animated::backdrop {
      transition: background-color 200ms ease;
      background-color: rgb(0 0 0 / 0.4);
    }
  `;
  document.head.appendChild(style);
}

ensureDemoStyles();

@Component({
  selector: 'dg-animated-close-content',
  standalone: true,
  template: `
    <h2>Animated dialog</h2>
    <p>
      Strategy: <code>{{ animationStrategy }}</code>. Close with the button, Escape, or a backdrop
      click — the exit transition always gets to finish first.
    </p>
    <div class="dg-actions">
      <button type="button" class="dg-btn dg-btn-outline" (click)="closeDialog()">Close</button>
    </div>
  `,
})
class AnimatedCloseContent {
  private readonly close = injectDialogClose<string>();
  @Input() animationStrategy: 'js-gate' | 'css-native' = 'js-gate';

  closeDialog(): void {
    this.close('closed via button');
  }
}

@Component({
  selector: 'dg-close-animations-demo',
  standalone: true,
  imports: [DemoLayout, DemoOutput, CodeBlock, StoryHeader],
  template: `
    <dg-demo-layout>
      <dg-story-header [title]="title" [subtitle]="subtitle" />
      <button type="button" class="dg-btn dg-btn-outline" (click)="handleClick()">
        Open animated dialog
      </button>
      <dg-demo-output>{{ resultText }}</dg-demo-output>
      <dg-code-block [code]="code" />
    </dg-demo-layout>
  `,
})
class CloseAnimationsDemo {
  private readonly dialog = injectDialog();
  @Input() animationStrategy: 'js-gate' | 'css-native' = 'js-gate';
  resultText = '(none yet)';
  readonly title = closeAnimationsCopy.title;
  readonly subtitle = closeAnimationsCopy.subtitle;

  get code(): string {
    return `const dialog = injectDialog();

const value = await dialog.open<string, AnimatedCloseContent>(AnimatedCloseContent, {
  animationStrategy: '${this.animationStrategy}',
  className: 'dialogist-animated dg-dialog',
  inputs: { animationStrategy: '${this.animationStrategy}' },
});`;
  }

  async handleClick(): Promise<void> {
    const value = await this.dialog.open<string, AnimatedCloseContent>(AnimatedCloseContent, {
      animationStrategy: this.animationStrategy,
      className: 'dialogist-animated dg-dialog',
      inputs: { animationStrategy: this.animationStrategy },
    });
    this.resultText = JSON.stringify(value);
  }
}

const meta: Meta<CloseAnimationsDemo> = {
  title: 'Angular/CloseAnimations',
  component: CloseAnimationsDemo,
  argTypes: {
    animationStrategy: {
      control: 'radio',
      options: ['js-gate', 'css-native'],
    },
  },
  args: {
    animationStrategy: 'js-gate',
  },
};

export default meta;

type Story = StoryObj<CloseAnimationsDemo>;

export const AnimatedClose: Story = {};
