import type { FC, ReactNode } from 'react';
import './SectionTitle.style.css';

export interface SectionTitleProps {
  title: string;
  /** Nombre d'éléments affiché entre parenthèses */
  count?: number;
  /** Information secondaire alignée à droite (ex : "parts égales") */
  aside?: ReactNode;
}

/**
 * Titre de section : "Achetés (4)", "Partagé entre ... parts égales".
 *
 * @example
 * <SectionTitle title="Achetés" count={4} />
 */
const SectionTitle: FC<SectionTitleProps> = ({ title, count, aside }) => (
  <div className="SectionTitle d-flex justify-content-between align-items-baseline mb-2" data-testid="SectionTitle">
    <h2 className="h6 fw-bold mb-0">
      {title}{count !== undefined && ` (${count})`}
    </h2>
    {aside && <small className="text-body-secondary">{aside}</small>}
  </div>
);

export default SectionTitle;
