import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import Header from './Header';

describe('<Header />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render its children as a level 1 heading', () => {
    render(<Header>TITLE</Header>);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('TITLE');
  });

  test('should call onClick when the title is clicked', () => {
    const handleClick = vi.fn();
    render(<Header onClick={handleClick}>TITLE</Header>);

    fireEvent.click(screen.getByRole('heading', { level: 1 }));

    expect(handleClick).toHaveBeenCalledOnce();
  });
});
