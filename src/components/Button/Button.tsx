import type { FC, ReactNode } from 'react';
import './Button.css';

export type ButtonLevel = 'primary' | 'secondary';

interface ButtonProps {
  children: ReactNode;
  level?: ButtonLevel;
  onClick: () => void;
}

/**
 * Bouton de l'application : le niveau choisit la classe Bootstrap.
 *
 * @example
 * <Button level="secondary" onClick={() => null}>Annuler</Button>
 */
const Button: FC<ButtonProps> = ({ children, level = 'primary', onClick }) => (
  <button
    type="button"
    className={`Button btn btn-${level}`}
    data-testid="Button"
    onClick={onClick}
  >
    {children}
  </button>
);

export default Button;
