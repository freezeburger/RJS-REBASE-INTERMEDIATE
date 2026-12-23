import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import CheckboxField from './CheckboxField';

describe('<CheckboxField />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should reflect the checked prop', () => {
    render(<CheckboxField label="Garder la surprise" checked onChange={vi.fn()} />);

    expect(screen.getByLabelText('Garder la surprise')).toBeChecked();
  });

  test('should describe the checkbox with its hint', () => {
    render(<CheckboxField label="Garder la surprise" hint="Paul ne verra pas ce cadeau" checked={false} onChange={vi.fn()} />);

    expect(screen.getByRole('checkbox')).toHaveAccessibleDescription('Paul ne verra pas ce cadeau');
  });

  test('should call onChange with the new checked state', () => {
    const handleChange = vi.fn();
    render(<CheckboxField label="Garder la surprise" checked={false} onChange={handleChange} />);

    fireEvent.click(screen.getByLabelText('Garder la surprise'));

    expect(handleChange).toHaveBeenCalledWith(true);
  });
});
