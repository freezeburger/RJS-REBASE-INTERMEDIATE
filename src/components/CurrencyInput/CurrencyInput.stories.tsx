import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import CurrencyInput from './CurrencyInput';

const meta = {
  title: 'Components/CurrencyInput',
  component: CurrencyInput,
  args: {
    label: 'Prix',
    value: '36,00',
    onChange: fn(),
  },
} satisfies Meta<typeof CurrencyInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
  args: { value: '' },
};

/** Le state vit dans la story : la saisie est réellement prise en compte */
export const Interactive: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return (
      <CurrencyInput
        {...args}
        value={value}
        onChange={v => { setValue(v); args.onChange(v); }}
      />
    );
  },
};
