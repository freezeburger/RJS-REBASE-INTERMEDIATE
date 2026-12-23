import { describe, test, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import SectionTitle from './SectionTitle';

describe('<SectionTitle />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render the title as a heading', () => {
    render(<SectionTitle title="Soldes" />);

    expect(screen.getByRole('heading', { name: 'Soldes' })).toBeInTheDocument();
  });

  test('should append the count in parentheses', () => {
    render(<SectionTitle title="Achetés" count={4} />);

    expect(screen.getByRole('heading')).toHaveTextContent('Achetés (4)');
  });

  test('should display a count of 0', () => {
    render(<SectionTitle title="À acheter" count={0} />);

    expect(screen.getByRole('heading')).toHaveTextContent('À acheter (0)');
  });

  test('should display the aside text', () => {
    render(<SectionTitle title="Partagé entre" aside="parts égales" />);

    expect(screen.getByText('parts égales')).toBeInTheDocument();
  });
});
