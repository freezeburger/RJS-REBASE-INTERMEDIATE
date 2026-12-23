import type { FC } from 'react';
import './Avatar.style.css';

export interface AvatarProps {
  /** Nom de la personne : l'initiale est affichée */
  name: string;
  selected?: boolean;
  /** Diamètre en pixels */
  size?: number;
}

/**
 * Pastille ronde avec l'initiale d'une personne.
 *
 * @example
 * <Avatar name="Mamie" selected />
 */
const Avatar: FC<AvatarProps> = ({ name, selected = false, size = 44 }) => (
  <span
    className={`Avatar rounded-circle border border-dark d-inline-flex align-items-center justify-content-center flex-shrink-0 ${selected ? 'bg-dark text-white' : 'bg-body text-body'}`}
    style={{ width: size, height: size, fontSize: size * 0.42 }}
    title={name}
    aria-hidden="true"
    data-testid="Avatar"
  >
    {name.charAt(0).toUpperCase()}
  </span>
);

export default Avatar;
