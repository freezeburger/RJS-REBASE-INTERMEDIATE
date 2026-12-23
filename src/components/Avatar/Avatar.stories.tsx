import type { Meta, StoryObj } from '@storybook/react';

import Avatar from './Avatar';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: {
    name: 'Infotel',
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: { name: 'Paul', selected: true },
};

export const Large: Story = {
  args: { name: 'Inès', size: 72 },
};

export const Online: Story = {
  args: { name: 'Inès', size: 72, selected: true },
};

