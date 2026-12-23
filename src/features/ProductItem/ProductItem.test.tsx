import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ProductItem from './ProductItem';
import { productFixture } from './ProductItem.fixture';

describe('<ProductItem />', () => {
  test('should mount', () => {
    render(<ProductItem item={productFixture} />);

    const productItem = screen.getByTestId('ProductItem');

    expect(productItem).toBeInTheDocument();
  });
});
