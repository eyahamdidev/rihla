import type { CSSProperties } from 'react';
import type { Tone } from '../lib/progress';

export function StampView({
  title,
  ar,
  tone,
  rot,
  lg,
  animate,
  small,
}: {
  title: string;
  ar?: boolean;
  tone: Tone;
  rot?: number;
  lg?: boolean;
  animate?: boolean;
  small?: string;
}) {
  const style = {
    '--stamp-color': `var(--${tone})`,
    '--stamp-rot': `${rot ?? -5}deg`,
  } as CSSProperties;
  return (
    <span className={`stamp${lg ? ' stamp-lg' : ''}${animate ? ' stamp-in' : ''}`} style={style}>
      <span>{small ?? 'Rihla · 1ʳᵉ année'}</span>
      <b className={ar ? 'ar-display' : undefined} style={ar ? { fontFamily: 'var(--font-ar-display)', fontSize: lg ? 28 : 15 } : undefined}>
        {title}
      </b>
    </span>
  );
}
