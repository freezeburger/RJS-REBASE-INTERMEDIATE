import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import Tabs from './Tabs';

const items = [
  { id: 'gifts', label: 'Cadeaux' },
  { id: 'balances', label: 'Équilibres' },
];

describe('<Tabs />', () => {
  // Vitest globals are disabled: Testing Library cannot auto-cleanup the DOM
  afterEach(cleanup);

  test('should render one tab per item', () => {
    render(<Tabs items={items} activeId="gifts" onChange={vi.fn()} />);

    expect(screen.getAllByRole('tab')).toHaveLength(2);
  });

  test('should mark only the active tab as selected', () => {
    render(<Tabs items={items} activeId="balances" onChange={vi.fn()} />);

    expect(screen.getByRole('tab', { name: 'Équilibres' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Équilibres' })).toHaveClass('active');
    expect(screen.getByRole('tab', { name: 'Cadeaux' })).toHaveAttribute('aria-selected', 'false');
  });

  test('should call onChange with the clicked tab id', () => {
    const handleChange = vi.fn();
    render(<Tabs items={items} activeId="gifts" onChange={handleChange} />);

    fireEvent.click(screen.getByRole('tab', { name: 'Équilibres' }));

    expect(handleChange).toHaveBeenCalledWith('balances');
  });
});
