import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ProductItem from './ProductItem';

describe('<ProductItem />', () => {
  test('should mount', () => {
    render(<ProductItem />);

    const productItem = screen.getByTestId('ProductItem');

    expect(productItem).toBeInTheDocument();
  });
});
