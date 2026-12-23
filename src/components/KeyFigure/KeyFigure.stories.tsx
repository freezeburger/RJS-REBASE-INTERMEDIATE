import type { Meta, StoryObj } from '@storybook/react';

import KeyFigure from './KeyFigure';
import Amount from '../Amount';

const meta = {
  title: 'Components/KeyFigure',
  component: KeyFigure,
  args: {
    value: <Amount value={315} />,
    label: 'de cadeaux achetés',
  },
} satisfies Meta<typeof KeyFigure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Balance: Story = {
  args: {
    value: <Amount value={30} signed />,
    label: 'on vous doit',
  },
};

/** Deux chiffres côte à côte, comme dans l'en-tête de groupe */
export const Pair: Story = {
  render: () => (
    <div className="row">
      <div className="col"><KeyFigure value={<Amount value={315} />} label="de cadeaux achetés" /></div>
      <div className="col"><KeyFigure value={<Amount value={30} signed />} label="on vous doit" /></div>
    </div>
  ),
};
