import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import Header from './Header';

const meta = {
  title: 'Components/Header',
  component: Header,
  args: {
    children: 'TITLE',
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Clickable: Story = {
  args: {
    children: 'Click me',
    onClick: fn(),
  },
};
