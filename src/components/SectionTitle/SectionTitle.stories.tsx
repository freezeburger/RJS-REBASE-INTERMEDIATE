import type { Meta, StoryObj } from '@storybook/react';

import SectionTitle from './SectionTitle';

const meta = {
  title: 'Components/SectionTitle',
  component: SectionTitle,
  args: {
    title: 'Soldes',
  },
} satisfies Meta<typeof SectionTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCount: Story = {
  args: { title: 'Achetés', count: 4 },
};

export const WithAside: Story = {
  args: { title: 'Partagé entre', aside: 'parts égales' },
};
