import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import BalancePage from './BalancePage';

describe('<BalancePage />', () => {
  test('should mount', () => {
    render(<BalancePage />);

    const balancePage = screen.getByTestId('BalancePage');

    expect(balancePage).toBeInTheDocument();
  });
});
