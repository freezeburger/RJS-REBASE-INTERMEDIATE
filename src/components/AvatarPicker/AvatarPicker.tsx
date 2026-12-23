import type { FC } from 'react';
import './AvatarPicker.style.css';

import Avatar from '../Avatar';

export interface Person {
  id: string;
  name: string;
}

export interface AvatarPickerProps {
  /** Libellé du groupe (accessibilité + titre affiché) */
  label: string;
  people: Person[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

/**
 * Choix d'une personne parmi une liste d'avatars (ex : "Pour qui ?").
 *
 * @example
 * <AvatarPicker label="Pour qui ?" people={people} selectedId="paul" onSelect={setRecipient} />
 */
const AvatarPicker: FC<AvatarPickerProps> = ({ label, people, selectedId, onSelect }) => (
  <div className="AvatarPicker" data-testid="AvatarPicker">
    <div className="form-label fw-semibold">{label}</div>

    <div className="d-flex justify-content-between gap-2" role="radiogroup" aria-label={label}>
      {people.map(person => {
        const selected = person.id === selectedId;
        return (
          <button
            key={person.id}
            type="button"
            role="radio"
            aria-checked={selected}
            className="btn btn-link text-body text-decoration-none p-0 d-flex flex-column align-items-center gap-1"
            onClick={() => onSelect(person.id)}
          >
            <Avatar name={person.name} selected={selected} />
            <small className={selected ? 'fw-bold' : ''}>{person.name}</small>
          </button>
        );
      })}
    </div>
  </div>
);

export default AvatarPicker;
