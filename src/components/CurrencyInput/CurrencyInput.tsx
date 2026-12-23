import { useId, type FC } from 'react';
import './CurrencyInput.style.css';

export interface CurrencyInputProps {
  label: string;
  /** Valeur saisie (chaîne : l'utilisateur peut être en cours de frappe) */
  value: string;
  onChange: (value: string) => void;
  /** Symbole affiché à droite */
  symbol?: string;
  placeholder?: string;
}

/**
 * Champ de saisie d'un prix avec le symbole monétaire.
 *
 * @example
 * <CurrencyInput label="Prix" value={price} onChange={setPrice} />
 */
const CurrencyInput: FC<CurrencyInputProps> = ({ label, value, onChange, symbol = '€', placeholder = '0,00' }) => {
  const id = useId();

  return (
    <div className="CurrencyInput" data-testid="CurrencyInput">
      <label htmlFor={id} className="form-label fw-semibold">{label}</label>
      <div className="input-group">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className="form-control"
          value={value}
          placeholder={placeholder}
          onChange={e => onChange(e.target.value)}
        />
        <span className="input-group-text">{symbol}</span>
      </div>
    </div>
  );
};

export default CurrencyInput;
