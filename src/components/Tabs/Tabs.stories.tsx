import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import Tabs from './Tabs';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: {
    items: [
      { id: 'gifts', label: 'Cadeaux' },
      { id: 'balances', label: 'Équilibres' },
    ],
    activeId: 'gifts',
    onChange: fn(),
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GiftsActive: Story = {};

export const BalancesActive: Story = {
  args: { activeId: 'balances' },
};

/** Le state vit dans la story : cliquer change réellement d'onglet */
export const Interactive: Story = {
  render: function Render(args) {
    const [activeId, setActiveId] = useState(args.activeId);
    return (
      <Tabs
        {...args}
        activeId={activeId}
        onChange={id => { setActiveId(id); args.onChange(id); }}
      />
    );
  },
};
