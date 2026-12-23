import { Fragment, useId, type FC } from 'react';
import './SegmentedControl.style.css';

export interface SegmentOption {
  value: string;
  label: string;
}

export interface SegmentedControlProps {
  label: string;
  options: SegmentOption[];
  value: string;
  onChange: (value: string) => void;
}

/**
 * Choix exclusif entre quelques options (ex : statut "À acheter" / "Acheté").
 * Radios natifs + Bootstrap btn-check : accessible au clavier.
 *
 * @example
 * <SegmentedControl label="Statut" options={options} value="todo" onChange={setStatus} />
 */
const SegmentedControl: FC<SegmentedControlProps> = ({ label, options, value, onChange }) => {
  const name = useId();

  return (
    <div className="SegmentedControl" data-testid="SegmentedControl">
      <div className="form-label fw-semibold">{label}</div>

      <div className="btn-group w-100" role="group" aria-label={label}>
        {options.map(option => {
          const id = `${name}-${option.value}`;
          return (
            <Fragment key={option.value}>
              <input
                type="radio"
                className="btn-check"
                name={name}
                id={id}
                value={option.value}
                checked={option.value === value}
                onChange={() => onChange(option.value)}
              />
              <label className="btn btn-outline-dark" htmlFor={id}>{option.label}</label>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default SegmentedControl;
