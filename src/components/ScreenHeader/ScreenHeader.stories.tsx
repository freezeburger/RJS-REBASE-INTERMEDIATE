import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';

import ScreenHeader from './ScreenHeader';

const meta = {
  title: 'Components/ScreenHeader',
  component: ScreenHeader,
  args: {
    title: 'Nouveau cadeau',
    action: 'close',
    onAction: fn(),
  },
} satisfies Meta<typeof ScreenHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Close: Story = {};

export const Back: Story = {
  args: { title: 'Choisir un cadeau', action: 'back' },
  // Interaction test: also runs with the Storybook Vitest plugin
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Retour' }));

    await expect(args.onAction).toHaveBeenCalledOnce();
  },
};
