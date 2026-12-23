import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';

import HeaderPage from './HeaderPage';

const meta = {
  title: 'Components/HeaderPage',
  component: HeaderPage,
  args: {
    children: 'Selection',
    showBackButton: true,
    onGoBack: fn(),
  },
} satisfies Meta<typeof HeaderPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithBackButton: Story = {
  // Interaction test: also runs with the Storybook Vitest plugin
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Retour' }));

    await expect(args.onGoBack).toHaveBeenCalledOnce();
  },
};

export const WithoutBackButton: Story = {
  args: {
    children: 'Home',
    showBackButton: false,
  },
};
