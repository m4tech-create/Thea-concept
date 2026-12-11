import {type Ref} from 'react';
import {products} from '../content';
import {scrollToY} from '../lib/scroll';
import {CARDS} from '../lib/timeline';

/**
 * A thin vertical rail on the right edge: one tick per piece, the current one
 * lit with its name, and a lagoon line filling as the camera travels down.
 * Clicking a marker glides straight to that piece's hold window.
 */
export function ChapterRail({ref}: {ref?: Ref<HTMLDivElement>}) {
  const jumpTo = (i: number) => {
    const film = document.getElementById('film');
    const w = CARDS[i];
    if (!film || !w) return;
    const u = (w.inB + w.outA) / 2;
    const top = film.getBoundingClientRect().top + window.scrollY;
    const span = Math.max(1, film.offsetHeight - window.innerHeight);
    scrollToY(top + u * span, false);
  };

  return (
    <nav
      ref={ref}
      aria-label="Collection chapters"
      style={{opacity: 0}}
      className="pointer-events-auto absolute top-1/2 right-6 z-20 -translate-y-1/2 transition-opacity duration-700 max-md:hidden"
    >
      <div className="relative flex h-[38vh] flex-col justify-between pr-4">
        <span className="pointer-events-none absolute top-0 right-0 h-full w-px bg-bone/15" />
        <span className="pointer-events-none absolute top-0 right-0 h-full w-px origin-top bg-paraiba [transform:scaleY(var(--fill,0))]" />
        {products.map((p, i) => (
          <button
            key={p.id}
            type="button"
            data-ch
            onClick={() => jumpTo(i)}
            aria-label={`Jump to ${p.name.join(' ')}`}
            className="group flex items-center justify-end gap-3 py-1 text-right"
          >
            <span className="label translate-x-2 text-bone opacity-0 transition-all duration-500 ease-silk group-hover:translate-x-0 group-hover:opacity-80 group-data-[on]:translate-x-0 group-data-[on]:opacity-100">
              {p.name.join(' ')}
            </span>
            <span className="label text-bone/45 transition-colors duration-500 group-hover:text-bone group-data-[on]:text-paraiba">
              {p.index}
            </span>
            <span className="pointer-events-none absolute right-0 h-px w-2 bg-bone/40 transition-all duration-500 group-hover:w-3 group-data-[on]:w-4 group-data-[on]:bg-paraiba" />
          </button>
        ))}
      </div>
    </nav>
  );
}
