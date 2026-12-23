import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';

import ProductFilter from './ProductFilter';

const meta = {
  title: 'Features/ProductFilter',
  component: ProductFilter,
  tags: ['autodocs'],
  args: {
    categories: ['beauty', 'fragrances', 'furniture', 'groceries'],
    onChangeCategory: fn(),
    onChangeText: fn(),
  },
} satisfies Meta<typeof ProductFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoCategories: Story = {
  args: { categories: [] },
};
