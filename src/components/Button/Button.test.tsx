import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import Button from './Button';

describe('<Button />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render its children', () => {
    render(<Button onClick={vi.fn()}>Valider</Button>);

    expect(screen.getByRole('button', { name: 'Valider' })).toBeInTheDocument();
  });

  test('should be primary by default', () => {
    render(<Button onClick={vi.fn()}>Valider</Button>);

    expect(screen.getByRole('button')).toHaveClass('btn', 'btn-primary');
  });

  test('should apply the secondary level', () => {
    render(<Button level="secondary" onClick={vi.fn()}>Voir plus</Button>);

    expect(screen.getByRole('button')).toHaveClass('btn-secondary');
    expect(screen.getByRole('button')).not.toHaveClass('btn-primary');
  });

  test('should call onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Valider</Button>);

    fireEvent.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledOnce();
  });
});
