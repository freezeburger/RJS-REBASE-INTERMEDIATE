import type { FC, ReactNode } from 'react';
import './MediaRow.style.css';

export interface MediaRowProps {
  title: string;
  subtitle?: ReactNode;
  /** Valeur principale à droite (ex : <Amount />) */
  value?: ReactNode;
  /** Précision sous la valeur (ex : "votre part 30,00 €") */
  valueHint?: ReactNode;
  /** Vignette ; un emplacement gris est affiché si absente */
  imageUrl?: string;
  /** Élément placé avant la vignette (ex : un bouton radio) */
  leading?: ReactNode;
  /** Ligne mise en évidence (ex : produit sélectionné) */
  active?: boolean;
}

const THUMBNAIL_SIZE = 48;

/**
 * Ligne de liste : vignette, titre, sous-titre et valeur à droite.
 * Sert pour les cadeaux comme pour les produits du catalogue.
 *
 * @example
 * <MediaRow title="Machine à café" subtitle="Pour Mamie, payé par vous" value={<Amount value={120} />} />
 */
const MediaRow: FC<MediaRowProps> = ({ title, subtitle, value, valueHint, imageUrl, leading, active = false }) => (
  <div
    className={`MediaRow d-flex align-items-center gap-3 px-2 py-2 border-bottom ${active ? 'bg-body-secondary' : ''}`}
    data-testid="MediaRow"
  >
    {leading}

    {imageUrl
      ? <img src={imageUrl} alt="" width={THUMBNAIL_SIZE} height={THUMBNAIL_SIZE} className="rounded border object-fit-cover flex-shrink-0" />
      : <div className="rounded border bg-body-tertiary flex-shrink-0" style={{ width: THUMBNAIL_SIZE, height: THUMBNAIL_SIZE }} data-testid="MediaRow-placeholder" />
    }

    <div className="flex-grow-1 overflow-hidden">
      <div className="fw-semibold text-truncate">{title}</div>
      {subtitle && <div className="small text-body-secondary text-truncate">{subtitle}</div>}
    </div>

    {(value || valueHint) &&
      <div className="text-end flex-shrink-0">
        {value && <div className="fw-semibold">{value}</div>}
        {valueHint && <div className="small text-body-secondary">{valueHint}</div>}
      </div>
    }
  </div>
);

export default MediaRow;
