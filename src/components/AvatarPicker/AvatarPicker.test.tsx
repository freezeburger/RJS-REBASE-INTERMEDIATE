import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import AvatarPicker from './AvatarPicker';

const people = [
  { id: 'mamie', name: 'Mamie' },
  { id: 'paul', name: 'Paul' },
];

describe('<AvatarPicker />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render one radio per person inside a labelled group', () => {
    render(<AvatarPicker label="Pour qui ?" people={people} onSelect={vi.fn()} />);

    expect(screen.getByRole('radiogroup', { name: 'Pour qui ?' })).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });

  test('should mark the selected person as checked', () => {
    render(<AvatarPicker label="Pour qui ?" people={people} selectedId="paul" onSelect={vi.fn()} />);

    expect(screen.getByRole('radio', { name: /Paul/ })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: /Mamie/ })).toHaveAttribute('aria-checked', 'false');
  });

  test('should call onSelect with the person id', () => {
    const handleSelect = vi.fn();
    render(<AvatarPicker label="Pour qui ?" people={people} onSelect={handleSelect} />);

    fireEvent.click(screen.getByRole('radio', { name: /Mamie/ }));

    expect(handleSelect).toHaveBeenCalledWith('mamie');
  });
});
