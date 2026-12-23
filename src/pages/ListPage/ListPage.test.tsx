import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ListPage from './ListPage';

describe('<ListPage />', () => {
  test('should mount', () => {
    render(<ListPage />);

    const listPage = screen.getByTestId('ListPage');

    expect(listPage).toBeInTheDocument();
  });
});
