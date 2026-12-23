import type { FC } from 'react';
import './Amount.style.css';

export interface AmountProps {
  /** Montant en unités (ex : 315 pour 315,00 €) */
  value: number;
  /** Affiche le signe + / - (soldes) */
  signed?: boolean;
  /** Code devise ISO 4217 */
  currency?: string;
  className?: string;
}

/**
 * Affiche un montant formaté en français : 315,00 € / +30,00 € / -15,00 €
 *
 * @example
 * <Amount value={30} signed />
 */
const Amount: FC<AmountProps> = ({ value, signed = false, currency = 'EUR', className = '' }) => {
  const formatter = new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency,
    signDisplay: signed ? 'exceptZero' : 'auto',
  });

  return (
    <span className={`Amount text-nowrap ${className}`.trim()} data-testid="Amount">
      {formatter.format(value)}
    </span>
  );
};

export default Amount;
