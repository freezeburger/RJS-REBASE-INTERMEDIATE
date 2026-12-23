import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import CurrencyInput from './CurrencyInput';

describe('<CurrencyInput />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should link the label to the input', () => {
    render(<CurrencyInput label="Prix" value="36,00" onChange={vi.fn()} />);

    expect(screen.getByLabelText('Prix')).toHaveValue('36,00');
  });

  test('should display the currency symbol', () => {
    render(<CurrencyInput label="Prix" value="" onChange={vi.fn()} symbol="$" />);

    expect(screen.getByText('$')).toBeInTheDocument();
  });

  test('should call onChange with the typed value', () => {
    const handleChange = vi.fn();
    render(<CurrencyInput label="Prix" value="" onChange={handleChange} />);

    fireEvent.change(screen.getByLabelText('Prix'), { target: { value: '12,50' } });

    expect(handleChange).toHaveBeenCalledWith('12,50');
  });
});
