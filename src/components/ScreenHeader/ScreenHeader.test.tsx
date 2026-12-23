import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ScreenHeader from './ScreenHeader';

describe('<ScreenHeader />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render the title as a level 1 heading', () => {
    render(<ScreenHeader title="Nouveau cadeau" action="close" onAction={vi.fn()} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Nouveau cadeau');
  });

  test('should render a close button for action="close"', () => {
    render(<ScreenHeader title="Nouveau cadeau" action="close" onAction={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Fermer' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Retour' })).not.toBeInTheDocument();
  });

  test('should call onAction when the back button is clicked', () => {
    const handleAction = vi.fn();
    render(<ScreenHeader title="Choisir un cadeau" action="back" onAction={handleAction} />);

    fireEvent.click(screen.getByRole('button', { name: 'Retour' }));

    expect(handleAction).toHaveBeenCalledOnce();
  });
});
