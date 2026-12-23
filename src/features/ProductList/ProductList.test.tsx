import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ProductList from './ProductList';

describe('<ProductList />', () => {
  test('should mount', () => {
    render(<ProductList />);

    const productList = screen.getByTestId('ProductList');

    expect(productList).toBeInTheDocument();
  });
});
