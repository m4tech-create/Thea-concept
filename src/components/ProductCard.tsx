import {useEffect, useRef, useState, type Ref} from 'react';
import {brand, products, type Product} from '../content';
import {bagStore} from '../lib/bag';
import {Price} from './Price';

type Props = {product: Product; side: 'left' | 'right'; ref?: Ref<HTMLElement>};

/**
 * The add-to-cart card that slides in once the camera has landed on a piece.
 * Desktop: a full-height ivory panel from the left or right edge (the Stage
 * narrows the film so the jewel stays in view). Phones: a bottom sheet.
 * The Stage drives `transform` and the `[data-k]` stagger directly.
 */
export function ProductCard({product, side, ref}: Props) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const add = () => {
    bagStore.add(product.id, qty);
    bagStore.flash(product.id);
    setAdded(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 2400);
  };

  return (
    <aside
      ref={ref}
      aria-label={`${product.name.join(' ')} — add to bag`}
      style={{visibility: 'hidden'}}
      className={`absolute z-30 flex flex-col bg-bone text-ink will-change-transform
        max-md:inset-x-0 max-md:bottom-0 max-md:h-[72svh] max-md:overflow-y-auto max-md:rounded-t-[26px] max-md:px-5 max-md:pt-4 max-md:pb-4
        md:inset-y-0 md:w-[clamp(420px,41vw,640px)] md:px-[clamp(28px,3vw,52px)] md:pt-24 md:pb-[clamp(20px,3vh,36px)]
        ${side === 'left' ? 'md:left-0' : 'md:right-0'}`}
    >
      <div data-k className="label flex items-center justify-between text-ink/60">
        <span>
          N°{product.index} <span className="text-ink/35">/ 0{products.length}</span>
        </span>
        <span>{brand.collection}</span>
      </div>

      <div className="mt-[clamp(8px,2.4vh,26px)] max-md:mt-2">
        <div className="min-w-0">
          <p data-k className="label text-paraiba-deep">
            {product.eyebrow}
          </p>
          <h3 data-k className="display mt-2 text-[clamp(30px,4.3vw,78px)] text-ink max-md:mt-1 max-md:text-[clamp(24px,7.2vw,32px)]">
            {product.name[0]} <em>{product.name[1]}</em>
          </h3>
        </div>
      </div>

      <p data-k className="mt-3 w-full text-[15.5px] leading-[1.65] text-ink/85 max-md:mt-2 max-md:text-[13.5px] max-md:leading-[1.5]">
        {product.description}
      </p>

      <figure
        data-k
        className="relative mt-[clamp(10px,2.4vh,24px)] min-h-[175px] flex-1 overflow-hidden rounded-[22px] bg-[radial-gradient(70%_70%_at_50%_45%,#e2ded9,#cbc6c1)] max-md:mt-3"
      >
        <img
          src={product.image}
          alt={`${product.name.join(' ')}, ${product.material}`}
          className="absolute inset-0 m-auto h-full w-full object-contain p-2 [mask-image:radial-gradient(closest-side,black_76%,transparent)]"
        />
        <figcaption className="label absolute bottom-3 left-4 text-ink/50">Oceanic Paraíba · Brazil</figcaption>
        <span className="label absolute top-3 right-4 text-ink/50">{product.index}</span>
      </figure>

      <dl data-k className="mt-4 grid grid-cols-3 gap-3 border-t border-ink/15 pt-3 max-md:mt-3 max-md:pt-2.5">
        {product.specs.map(([k, v]) => (
          <div key={k}>
            <dt className="label text-ink/60">{k}</dt>
            <dd className="mt-1 text-[14px] font-medium text-ink max-md:text-[13px]">{v}</dd>
          </div>
        ))}
      </dl>

      <div data-k className="mt-4 flex items-center gap-3 max-md:mt-3 max-md:gap-2">
        <button
          type="button"
          onClick={add}
          className="glint label h-12 flex-1 rounded-full bg-ink px-5 text-bone whitespace-nowrap transition-colors duration-500 hover:bg-graphite max-md:px-4"
        >
          <span className="relative z-10 inline-flex items-center gap-2">
            {added ? (
              <>
                <span className="inline-block size-1.5 rounded-full bg-paraiba" /> Added to bag
              </>
            ) : (
              'Add to bag'
            )}
          </span>
        </button>
        <div className="label flex h-12 shrink-0 items-center rounded-full border border-ink/25 text-ink">
          <button type="button" aria-label="Decrease quantity" className="h-full px-3.5 max-md:px-2.5" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <span className="w-4 text-center tabular-nums" aria-live="polite">
            {qty}
          </span>
          <button type="button" aria-label="Increase quantity" className="h-full px-3.5 max-md:px-2.5" onClick={() => setQty((q) => Math.min(9, q + 1))}>
            +
          </button>
        </div>
        <p className="display ml-1 text-[clamp(22px,2vw,30px)] whitespace-nowrap text-ink max-md:ml-0 max-md:text-[20px]">
          <Price value={product.price * qty} />
        </p>
      </div>
    </aside>
  );
}
