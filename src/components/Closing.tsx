import {useState, type CSSProperties} from 'react';
import {closing, products} from '../content';
import {bagStore} from '../lib/bag';
import {useReveals} from '../hooks/useReveals';
import {Price} from './Price';

/**
 * After the film unpins: an ivory sheet with rounded shoulders rises over the
 * last frame, holding all three pieces and the set.
 */
export function Closing() {
  const ref = useReveals<HTMLElement>();
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const total = products.reduce((a, p) => a + p.price, 0);

  const addPiece = (id: string) => {
    bagStore.add(id, 1);
    bagStore.flash(id);
    setJustAdded(id);
    window.setTimeout(() => setJustAdded((cur) => (cur === id ? null : cur)), 1800);
  };

  const addSet = () => {
    products.forEach((p) => bagStore.add(p.id, 1));
    bagStore.flash('set');
  };

  return (
    <section
      ref={ref}
      id="set"
      className="relative z-10 -mt-[10svh] rounded-t-[clamp(24px,3.5vw,48px)] bg-bone px-5 pt-[clamp(56px,8vh,96px)] pb-[clamp(56px,8vh,96px)] text-ink md:px-10"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="border-b border-ink/10 pb-8 md:pb-10">
          <p data-reveal className="label text-paraiba-deep">
            {closing.eyebrow}
          </p>
          <h2 data-reveal style={{'--d': '80ms'} as CSSProperties} className="display mt-3 text-[clamp(40px,4.8vw,72px)] text-ink">
            {closing.title[0]} <em>{closing.title[1]}</em>
          </h2>
          <p
            data-reveal
            style={{'--d': '160ms'} as CSSProperties}
            className="mt-4 max-w-[62ch] text-[17px] leading-[1.65] text-ink/85 md:text-[19px]"
          >
            {closing.body}
          </p>
        </div>

        <ul className="mt-[clamp(32px,5vh,56px)] grid gap-7 md:grid-cols-3 md:gap-6">
          {products.map((p, i) => (
            <li key={p.id} data-reveal style={{'--d': `${i * 110}ms`} as CSSProperties} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-ink/10 bg-[#cfcac5] shadow-[0_20px_50px_-24px_rgb(6_8_9/0.18)]">
                <img
                  src={p.image}
                  alt={`${p.name.join(' ')}, ${p.material}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.06]"
                />
                <span className="label absolute top-4 left-5 text-ink/70">N°{p.index}</span>
                <span className="label absolute top-4 right-4 rounded-full bg-ink/80 px-3 py-1 text-bone backdrop-blur-sm">
                  {p.specs[0][1]}
                </span>
                <button
                  type="button"
                  onClick={() => addPiece(p.id)}
                  className="glint label absolute right-4 bottom-4 left-4 h-12 rounded-full bg-ink text-bone transition-colors duration-300 hover:bg-graphite"
                >
                  <span className="relative z-10">{justAdded === p.id ? 'Added to bag ✓' : 'Add to bag'}</span>
                </button>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <p className="display text-[clamp(28px,2.4vw,38px)] text-ink">
                  {p.name[0]} <em>{p.name[1]}</em>
                </p>
                <p className="text-[15px] font-medium tabular-nums text-ink">
                  <Price value={p.price} />
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div
          data-reveal
          className="relative mt-[clamp(36px,5.5vh,64px)] flex flex-col gap-6 overflow-hidden rounded-[24px] border border-bone/10 bg-ink bg-[radial-gradient(65%_120%_at_92%_50%,rgb(11_93_102/0.35),transparent_65%)] px-6 py-6 text-bone md:flex-row md:items-center md:justify-between md:px-10 md:py-7"
        >
          <div className="flex items-center gap-5">
            <div className="flex -space-x-4">
              {products.map((p) => (
                <span key={p.id} className="size-14 overflow-hidden rounded-full bg-[#cfcac5] ring-2 ring-ink">
                  <img src={p.image} alt="" className="h-full w-full scale-150 object-cover" />
                </span>
              ))}
            </div>
            <div>
              <p className="label text-bone/45">{closing.setNote}</p>
              <p className="display mt-1 text-[28px]">
                Drops, pendant <em>&amp; ring</em>
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end md:gap-5">
            <p className="display text-[clamp(28px,3vw,36px)] text-bone">
              <Price value={total} />
            </p>
            <button
              type="button"
              onClick={addSet}
              className="glint label h-13 rounded-full border border-bone/20 bg-paraiba-deep px-8 py-4 text-bone transition-colors hover:bg-[#0e737e]"
            >
              <span className="relative z-10">Add the trio</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
