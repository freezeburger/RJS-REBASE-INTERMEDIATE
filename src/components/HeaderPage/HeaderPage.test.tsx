import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import HeaderPage from './HeaderPage';

describe('<HeaderPage />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should mount and display the title', () => {
    render(<HeaderPage showBackButton={false} onGoBack={vi.fn()}>Home</HeaderPage>);

    expect(screen.getByTestId('HeaderPage')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Home');
  });

  test('should hide the back button when showBackButton is false', () => {
    render(<HeaderPage showBackButton={false} onGoBack={vi.fn()}>Home</HeaderPage>);

    expect(screen.queryByRole('button', { name: 'Retour' })).not.toBeInTheDocument();
  });

  test('should call onGoBack when the back button is clicked', () => {
    const handleGoBack = vi.fn();
    render(<HeaderPage showBackButton onGoBack={handleGoBack}>Selection</HeaderPage>);

    fireEvent.click(screen.getByRole('button', { name: 'Retour' }));

    expect(handleGoBack).toHaveBeenCalledOnce();
  });
});
