import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import CheckboxField from './CheckboxField';

const meta = {
  title: 'Components/CheckboxField',
  component: CheckboxField,
  args: {
    label: 'Garder la surprise',
    hint: 'Paul ne verra pas ce cadeau',
    checked: true,
    onChange: fn(),
  },
} satisfies Meta<typeof CheckboxField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Checked: Story = {};

export const Unchecked: Story = {
  args: { checked: false },
};

export const WithoutHint: Story = {
  args: { hint: undefined },
};

/** Le state vit dans la story : cocher change réellement la case */
export const Interactive: Story = {
  render: function Render(args) {
    const [checked, setChecked] = useState(args.checked);
    return (
      <CheckboxField
        {...args}
        checked={checked}
        onChange={c => { setChecked(c); args.onChange(c); }}
      />
    );
  },
};
