import { useId, type FC } from 'react';
import './CheckboxField.style.css';

export interface CheckboxFieldProps {
  label: string;
  /** Explication affichée sous le libellé */
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/**
 * Case à cocher avec libellé et aide (ex : "Garder la surprise").
 *
 * @example
 * <CheckboxField label="Garder la surprise" hint="Paul ne verra pas ce cadeau" checked onChange={setSecret} />
 */
const CheckboxField: FC<CheckboxFieldProps> = ({ label, hint, checked, onChange }) => {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div className="CheckboxField form-check" data-testid="CheckboxField">
      <input
        id={id}
        type="checkbox"
        className="form-check-input"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        aria-describedby={hint ? hintId : undefined}
      />
      <label htmlFor={id} className="form-check-label fw-semibold">{label}</label>
      {hint && <div id={hintId} className="form-text mt-0">{hint}</div>}
    </div>
  );
};

export default CheckboxField;
