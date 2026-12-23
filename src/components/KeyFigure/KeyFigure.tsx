import type { FC, ReactNode } from 'react';
import './KeyFigure.style.css';

export interface KeyFigureProps {
  /** Valeur mise en avant (texte ou <Amount />) */
  value: ReactNode;
  label: string;
}

/**
 * Chiffre clé avec sa légende : "315,00 € — de cadeaux achetés".
 *
 * @example
 * <KeyFigure value={<Amount value={315} />} label="de cadeaux achetés" />
 */
const KeyFigure: FC<KeyFigureProps> = ({ value, label }) => (
  <div className="KeyFigure" data-testid="KeyFigure">
    <div className="fs-5 fw-bold lh-sm">{value}</div>
    <div className="small text-body-secondary">{label}</div>
  </div>
);

export default KeyFigure;
