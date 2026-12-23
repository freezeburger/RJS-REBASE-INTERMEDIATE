import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import SegmentedControl from './SegmentedControl';

const options = [
  { value: 'todo', label: 'À acheter' },
  { value: 'bought', label: 'Acheté' },
];

describe('<SegmentedControl />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render a labelled group of radios', () => {
    render(<SegmentedControl label="Statut" options={options} value="todo" onChange={vi.fn()} />);

    expect(screen.getByRole('group', { name: 'Statut' })).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });

  test('should check the current value', () => {
    render(<SegmentedControl label="Statut" options={options} value="bought" onChange={vi.fn()} />);

    expect(screen.getByLabelText('Acheté')).toBeChecked();
    expect(screen.getByLabelText('À acheter')).not.toBeChecked();
  });

  test('should call onChange with the clicked option value', () => {
    const handleChange = vi.fn();
    render(<SegmentedControl label="Statut" options={options} value="todo" onChange={handleChange} />);

    fireEvent.click(screen.getByLabelText('Acheté'));

    expect(handleChange).toHaveBeenCalledWith('bought');
  });
});
