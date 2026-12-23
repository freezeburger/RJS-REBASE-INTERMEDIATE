import type { FC } from 'react';
import './Tabs.style.css';

export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
}

/**
 * Onglets pleine largeur (Bootstrap nav-underline).
 *
 * @example
 * <Tabs items={[{ id: 'gifts', label: 'Cadeaux' }]} activeId="gifts" onChange={setTab} />
 */
const Tabs: FC<TabsProps> = ({ items, activeId, onChange }) => (
  <ul className="Tabs nav nav-underline nav-fill border-bottom" role="tablist" data-testid="Tabs">
    {items.map(item => {
      const active = item.id === activeId;
      return (
        <li className="nav-item" key={item.id} role="presentation">
          <button
            type="button"
            role="tab"
            aria-selected={active}
            className={`nav-link w-100 ${active ? 'active fw-bold text-body' : 'text-body-secondary'}`}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        </li>
      );
    })}
  </ul>
);

export default Tabs;
