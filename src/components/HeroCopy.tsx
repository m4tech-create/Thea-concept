import {type Ref} from 'react';
import {hero, products} from '../content';
import {scrollToY} from '../lib/scroll';
import {CARDS} from '../lib/timeline';
import {Price} from './Price';

/** Jumps smoothly into the pinned stage at a given card hold window. */
function jumpToCard(index: number) {
  const film = document.getElementById('film');
  const w = CARDS[index];
  if (!film || !w) return;
  const u = (w.inB + w.outA) / 2;
  const top = film.getBoundingClientRect().top + window.scrollY;
  const span = Math.max(1, film.offsetHeight - window.innerHeight);
  scrollToY(top + u * span, false);
}

/**
 * The hero frame's type, kept minimal: a two-line editorial headline and one
 * readable line bottom left, a compact teaser for the ring bottom right.
 * A soft shadow sits under the type so it reads over the film.
 * Every `[data-out]` node is blurred away by the Stage as the camera moves.
 */
export function HeroCopy({ref}: {ref?: Ref<HTMLDivElement>}) {
  const ring = products[2];
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10">
      <div
        data-out
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_20%,rgb(6_8_9/0.7),transparent_70%),radial-gradient(45%_35%_at_0%_100%,rgb(6_8_9/0.65),transparent_75%)]"
      />

      {/* Headline in the dark space under the logo */}
      <div className="absolute inset-x-0 top-0 mx-auto max-w-[1680px] px-5 pt-[clamp(124px,20vh,210px)] md:px-10">
        <h1 className="display text-pool max-md:text-[clamp(38px,9.2vw,54px)] md:text-[clamp(50px,4.4vw,82px)]">
          {hero.headline.map((line, li) => (
            <span key={li} data-out className="block">
              {line.map((part, pi) =>
                part.i ? (
                  <em key={pi} className="pr-[0.04em]">
                    {part.t}
                  </em>
                ) : (
                  <span key={pi}>{part.t}</span>
                ),
              )}
            </span>
          ))}
        </h1>
      </div>

      <div className="relative mx-auto flex h-full max-w-[1680px] items-end justify-between gap-10 px-5 pb-8 md:px-10 md:pb-12">
        <div data-out>
          <p className="max-w-[42ch] text-[16px] leading-[1.6] text-bone/90 md:text-[18px]">{hero.line}</p>
          <button
            type="button"
            onClick={() => jumpToCard(0)}
            className="label pointer-events-auto mt-4 inline-flex items-center gap-2 text-pool transition-colors hover:text-bone"
          >
            <span>Explore the pieces</span>
            <span aria-hidden>↓</span>
          </button>
        </div>
        {/* Compact teaser for the ring on her hand */}
        <button
          type="button"
          onClick={() => jumpToCard(2)}
          data-out
          aria-label={`Jump to ${ring.name.join(' ')}`}
          className="group pointer-events-auto flex shrink-0 items-center gap-4 text-left max-md:hidden"
        >
          <div className="text-right">
            <p className="label text-bone/60">N°{ring.index}</p>
            <p className="mt-1.5 text-[14px] font-medium text-bone transition-colors group-hover:text-pool">{ring.name.join(' ')}</p>
            <p className="display mt-1 text-[22px] text-bone">
              <Price value={ring.price} />
            </p>
          </div>
          <div className="size-[104px] overflow-hidden rounded-[22px] bg-[#cfcac5] shadow-[0_24px_60px_-18px_rgb(11_93_102/0.45)]">
            <img src={ring.image} alt="" className="h-full w-full scale-[1.3] object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.38]" />
          </div>
        </button>
      </div>
    </div>
  );
}
