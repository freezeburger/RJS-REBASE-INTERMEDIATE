import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import SegmentedControl from './SegmentedControl';

const meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  args: {
    label: 'Statut',
    options: [
      { value: 'todo', label: 'À acheter' },
      { value: 'bought', label: 'Acheté' },
    ],
    value: 'todo',
    onChange: fn(),
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ToBuy: Story = {};

export const Bought: Story = {
  args: { value: 'bought' },
};

/** Le state vit dans la story : cliquer change réellement la valeur */
export const Interactive: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return (
      <SegmentedControl
        {...args}
        value={value}
        onChange={v => { setValue(v); args.onChange(v); }}
      />
    );
  },
};
