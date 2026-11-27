import type { ReactNode } from 'react';
import { useTilt } from '../../hooks/useTilt';
import { Croissant } from '../brand/Croissant';
import { Icon } from '../brand/Icon';
import chocolatePack from '../../assets/pack-chocolate.jpg';
import zaatarPack from '../../assets/pack-zaatar.jpg';
import './PackStage.css';

interface Floater {
  key: string;
  className: string;
  node: ReactNode;
}

const FLOATERS: Floater[] = [
  { key: 'croissant-front', className: 'floater floater--croissant-a', node: <Croissant /> },
  { key: 'croissant-back', className: 'floater floater--croissant-b', node: <Croissant /> },
  { key: 'spark-1', className: 'floater floater--spark floater--spark-a', node: <Icon name="sparkle" size={34} /> },
  { key: 'spark-2', className: 'floater floater--spark floater--spark-b', node: <Icon name="sparkle" size={22} /> },
  { key: 'spark-3', className: 'floater floater--spark floater--spark-c', node: <Icon name="sparkle" size={26} /> },
];

/**
 * Hero "display stage": real product photos as thick 3D cards plus illustrated
 * croissants at different depths. The whole scene rotates with the pointer.
 */
export function PackStage({ chocolateAlt, zaatarAlt }: { chocolateAlt: string; zaatarAlt: string }) {
  const ref = useTilt<HTMLDivElement>({ max: 14, ease: 0.08, global: true });

  return (
    <div className="stage" ref={ref}>
      <div className="stage__scene">
        <div className="stage__sun" aria-hidden="true" />
        <div className="stage__ring" aria-hidden="true" />

        <figure className="pack pack--zaatar">
          <span className="pack__edge" aria-hidden="true" />
          <img src={zaatarPack} alt={zaatarAlt} width={768} height={1024} loading="eager" decoding="async" />
          <span className="pack__glare" aria-hidden="true" />
        </figure>

        <figure className="pack pack--chocolate">
          <span className="pack__edge" aria-hidden="true" />
          <img src={chocolatePack} alt={chocolateAlt} width={760} height={1024} loading="eager" decoding="async" />
          <span className="pack__glare" aria-hidden="true" />
        </figure>

        {FLOATERS.map((f) => (
          <div key={f.key} className={f.className} aria-hidden="true">
            <div className="floater__bob">{f.node}</div>
          </div>
        ))}

        <div className="stage__floor" aria-hidden="true" />
      </div>
    </div>
  );
}
