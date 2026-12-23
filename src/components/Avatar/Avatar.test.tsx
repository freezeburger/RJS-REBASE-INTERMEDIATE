import { describe, test, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import Avatar from './Avatar';

describe('<Avatar />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should display the uppercase initial', () => {
    render(<Avatar name="inès" />);

    expect(screen.getByTestId('Avatar')).toHaveTextContent('I');
  });

  test('should be dark when selected', () => {
    render(<Avatar name="Paul" selected />);

    expect(screen.getByTestId('Avatar')).toHaveClass('bg-dark', 'text-white');
  });

  test('should use the given size', () => {
    render(<Avatar name="Paul" size={60} />);

    expect(screen.getByTestId('Avatar')).toHaveStyle({ width: '60px', height: '60px' });
  });
});
