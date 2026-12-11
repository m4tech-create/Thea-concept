import {formatPrice} from '../content';

/** Renders INR price with balanced currency symbol sizing and crisp tabular numerals. */
export function Price({value, className = ''}: {value: number; className?: string}) {
  const formatted = formatPrice(value);
  const symbol = formatted.startsWith('₹') ? '₹' : '';
  const digits = symbol ? formatted.slice(1) : formatted;

  return (
    <span className={`inline-flex items-baseline tracking-normal tabular-nums ${className}`}>
      {symbol && <span className="mr-[0.06em] font-sans text-[0.76em] font-normal opacity-85">{symbol}</span>}
      <span>{digits}</span>
    </span>
  );
}
