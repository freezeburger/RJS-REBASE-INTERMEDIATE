import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ProductFilter from './ProductFilter';

describe('<ProductFilter />', () => {
  test('should mount', () => {
    render(<ProductFilter />);

    const productFilter = screen.getByTestId('ProductFilter');

    expect(productFilter).toBeInTheDocument();
  });
});
