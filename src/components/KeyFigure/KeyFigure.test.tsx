import { describe, test, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import KeyFigure from './KeyFigure';

describe('<KeyFigure />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render the value and its label', () => {
    render(<KeyFigure value="315,00 €" label="de cadeaux achetés" />);

    expect(screen.getByText('315,00 €')).toBeInTheDocument();
    expect(screen.getByText('de cadeaux achetés')).toBeInTheDocument();
  });

  test('should accept a component as value', () => {
    render(<KeyFigure value={<strong>+30</strong>} label="on vous doit" />);

    expect(screen.getByText('+30').tagName).toBe('STRONG');
  });
});
