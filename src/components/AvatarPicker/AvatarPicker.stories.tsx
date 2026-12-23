import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import AvatarPicker from './AvatarPicker';

const meta = {
  title: 'Components/AvatarPicker',
  component: AvatarPicker,
  args: {
    label: 'Pour qui ?',
    people: [
      { id: 'mamie', name: 'Mamie' },
      { id: 'papi', name: 'Papi' },
      { id: 'hugo', name: 'Hugo' },
      { id: 'ines', name: 'Inès' },
      { id: 'paul', name: 'Paul' },
    ],
    selectedId: 'paul',
    onSelect: fn(),
  },
} satisfies Meta<typeof AvatarPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoSelection: Story = {
  args: { selectedId: undefined },
};

/** Le state vit dans la story : cliquer change réellement la sélection */
export const Interactive: Story = {
  render: function Render(args) {
    const [selectedId, setSelectedId] = useState(args.selectedId);
    return (
      <AvatarPicker
        {...args}
        selectedId={selectedId}
        onSelect={id => { setSelectedId(id); args.onSelect(id); }}
      />
    );
  },
};
