import { describe, test, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import Amount from './Amount';

describe('<Amount />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  // toHaveTextContent normalise les espaces (Intl utilise une espace insécable avant €)
  test('should format a value in euros, French style', () => {
    render(<Amount value={315} />);

    expect(screen.getByTestId('Amount')).toHaveTextContent('315,00 €');
  });

  test('should not show a sign by default', () => {
    render(<Amount value={30} />);

    expect(screen.getByTestId('Amount')).toHaveTextContent(/^30,00 €$/);
  });

  test('should show + and - when signed', () => {
    render(<><Amount value={30} signed /><Amount value={-15} signed /></>);

    const [positive, negative] = screen.getAllByTestId('Amount');
    expect(positive).toHaveTextContent('+30,00 €');
    expect(negative).toHaveTextContent('-15,00 €');
  });

  test('should not sign zero', () => {
    render(<Amount value={0} signed />);

    expect(screen.getByTestId('Amount')).toHaveTextContent(/^0,00 €$/);
  });
});
