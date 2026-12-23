import type { Meta, StoryObj } from '@storybook/react';

import Amount from './Amount';

const meta = {
  title: 'Components/Amount',
  component: Amount,
  args: {
    value: 315,
  },
} satisfies Meta<typeof Amount>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PositiveBalance: Story = {
  args: { value: 30, signed: true },
};

export const NegativeBalance: Story = {
  args: { value: -15, signed: true },
};

export const ZeroBalance: Story = {
  args: { value: 0, signed: true },
};
