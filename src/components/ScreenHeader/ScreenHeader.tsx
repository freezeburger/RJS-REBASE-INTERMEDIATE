import type { FC } from 'react';
import './ScreenHeader.style.css';

export interface ScreenHeaderProps {
  title: string;
  /** "back" : flèche retour, "close" : croix de fermeture */
  action: 'back' | 'close';
  onAction: () => void;
}

/**
 * En-tête d'écran secondaire (formulaire, catalogue) avec retour ou fermeture.
 *
 * @example
 * <ScreenHeader title="Nouveau cadeau" action="close" onAction={close} />
 */
const ScreenHeader: FC<ScreenHeaderProps> = ({ title, action, onAction }) => (
  <header className="ScreenHeader d-flex align-items-center gap-2 border-bottom py-2" data-testid="ScreenHeader">
    {action === 'close'
      ? <button type="button" className="btn-close p-2" aria-label="Fermer" onClick={onAction} />
      : <button type="button" className="btn btn-link link-dark text-decoration-none fs-4 lh-1 px-2" aria-label="Retour" onClick={onAction}>&lsaquo;</button>
    }
    <h1 className="h5 fw-bold mb-0">{title}</h1>
  </header>
);

export default ScreenHeader;
