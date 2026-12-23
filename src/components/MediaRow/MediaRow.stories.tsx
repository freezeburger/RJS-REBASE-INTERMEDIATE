import type { Meta, StoryObj } from '@storybook/react';

import MediaRow from './MediaRow';
import Amount from '../Amount';

const meta = {
  title: 'Components/MediaRow',
  component: MediaRow,
  args: {
    title: 'Machine à café',
    subtitle: 'Pour Mamie, payé par vous',
    value: <Amount value={120} />,
    valueHint: <>votre part <Amount value={30} /></>,
  },
} satisfies Meta<typeof MediaRow>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Ligne de la liste des cadeaux */
export const Gift: Story = {};

/** Ligne du catalogue produit, avec radio et image */
export const Product: Story = {
  args: {
    title: 'Basketball',
    subtitle: 'Note 4,7 sur 5, 75 en stock',
    value: <Amount value={14.99} />,
    valueHint: undefined,
    imageUrl: 'https://cdn.dummyjson.com/product-images/sports-accessories/basketball/thumbnail.webp',
    leading: <input className="form-check-input mt-0" type="radio" aria-label="Basketball" />,
  },
};

export const ProductSelected: Story = {
  args: {
    ...Product.args,
    leading: <input className="form-check-input mt-0" type="radio" aria-label="Basketball" defaultChecked />,
    active: true,
  },
};

export const TitleOnly: Story = {
  args: { subtitle: undefined, value: undefined, valueHint: undefined },
};
