import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ProductSelectionInfo from './ProductSelectionInfo';

describe('<ProductSelectionInfo />', () => {
  test('should mount', () => {
    render(<ProductSelectionInfo />);

    const productSelectionInfo = screen.getByTestId('ProductSelectionInfo');

    expect(productSelectionInfo).toBeInTheDocument();
  });
});
