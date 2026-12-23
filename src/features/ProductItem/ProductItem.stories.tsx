import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import ProductItem from './ProductItem';
import { productFixture } from './ProductItem.fixture';

const meta = {
  title: 'Features/ProductItem',
  component: ProductItem,
  args: {
    item: productFixture,
    selected: false,
    onSelect: fn(),
  },
} satisfies Meta<typeof ProductItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: { selected: true },
};
