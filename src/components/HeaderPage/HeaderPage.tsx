import type { FC, ReactNode } from 'react';
import './HeaderPage.css';

interface HeaderPageProps {
  children: ReactNode;
  showBackButton: boolean;
  onGoBack: () => void;
}

const HeaderPage: FC<HeaderPageProps> = ({ children, showBackButton, onGoBack }) => (

  <div className="HeaderPage" data-testid="HeaderPage">

    <h1 className="h3 mb-0 d-flex align-items-center gap-3">
      {showBackButton &&
        <button type='button' onClick={onGoBack} className="btn btn-outline-secondary btn-sm" aria-label="Retour">
          &larr; Retour
        </button>
      }
      {children}
    </h1>
  </div>
);

export default HeaderPage;
