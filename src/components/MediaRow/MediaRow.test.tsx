import { describe, test, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import MediaRow from './MediaRow';

describe('<MediaRow />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render title, subtitle, value and hint', () => {
    render(
      <MediaRow
        title="Machine à café"
        subtitle="Pour Mamie, payé par vous"
        value="120,00 €"
        valueHint="votre part 30,00 €"
      />
    );

    expect(screen.getByText('Machine à café')).toBeInTheDocument();
    expect(screen.getByText('Pour Mamie, payé par vous')).toBeInTheDocument();
    expect(screen.getByText('120,00 €')).toBeInTheDocument();
    expect(screen.getByText('votre part 30,00 €')).toBeInTheDocument();
  });

  test('should show a placeholder when there is no image', () => {
    render(<MediaRow title="Plaid en laine" />);

    expect(screen.getByTestId('MediaRow-placeholder')).toBeInTheDocument();
  });

  test('should show the image when imageUrl is given', () => {
    const { container } = render(<MediaRow title="Basketball" imageUrl="https://example.com/ball.png" />);

    // alt="" : image décorative, donc pas de rôle "img" accessible
    expect(container.querySelector('img')).toHaveAttribute('src', 'https://example.com/ball.png');
    expect(screen.queryByTestId('MediaRow-placeholder')).not.toBeInTheDocument();
  });

  test('should render the leading element and highlight when active', () => {
    render(<MediaRow title="Basketball" leading={<input type="radio" aria-label="Basketball" />} active />);

    expect(screen.getByRole('radio', { name: 'Basketball' })).toBeInTheDocument();
    expect(screen.getByTestId('MediaRow')).toHaveClass('bg-body-secondary');
  });
});
