import {useEffect, useState} from 'react';
import {products} from '../content';
import {bagCount, bagStore, useBag, useBagOpen, useFlash} from '../lib/bag';
import {scrollToHash} from '../lib/scroll';
import {Price} from './Price';

/** Slide-in bag on the right, plus the editorial toast card that confirms each add. */
export function BagDrawer() {
  const bag = useBag();
  const open = useBagOpen();
  const flash = useFlash();
  const [toastId, setToastId] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [reserved, setReserved] = useState(false);

  useEffect(() => {
    if (!flash) return;
    setToastId(flash.id);
    setToastVisible(true);
    const t = window.setTimeout(() => setToastVisible(false), 5500);
    return () => window.clearTimeout(t);
  }, [flash]);

  useEffect(() => {
    if (open) setToastVisible(false);
    else setReserved(false);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && bagStore.setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const lines = products.filter((p) => bag[p.id]);
  const subtotal = lines.reduce((a, p) => a + p.price * bag[p.id], 0);
  const count = bagCount(bag);
  const toastProduct = toastId && toastId !== 'set' ? products.find((x) => x.id === toastId) : null;

  return (
    <>
      {/* Added-to-bag notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed inset-x-4 bottom-4 z-50 transition-all duration-[900ms] ease-silk md:inset-x-auto md:right-8 md:bottom-8 md:w-[360px] ${
          toastVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <div className="border border-bone/15 bg-ink/95 p-4 text-bone shadow-[0_24px_64px_-12px_rgb(0_0_0/0.85)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-bone/10 pb-2.5">
            <span className="label text-bone/60">{toastId === 'set' ? 'Trio added to bag' : 'Added to bag'}</span>
            <button
              type="button"
              onClick={() => setToastVisible(false)}
              aria-label="Dismiss notification"
              className="label text-bone/45 transition-colors hover:text-bone"
            >
              ✕
            </button>
          </div>

          {toastProduct ? (
            <div className="mt-3.5 flex items-center gap-3.5">
              <div className="size-13 shrink-0 overflow-hidden bg-[#cfcac5]">
                <img src={toastProduct.image} alt="" className="h-full w-full scale-125 object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="label text-bone/45">N°{toastProduct.index}</p>
                <p className="display mt-0.5 truncate text-[21px] text-bone">
                  {toastProduct.name[0]} <em>{toastProduct.name[1]}</em>
                </p>
              </div>
              <p className="text-[13px] font-medium text-bone">
                <Price value={toastProduct.price} />
              </p>
            </div>
          ) : (
            <div className="mt-3.5 flex items-center gap-3.5">
              <div className="flex shrink-0 -space-x-2.5">
                {products.map((p) => (
                  <span key={p.id} className="size-10 overflow-hidden rounded-full bg-[#cfcac5] ring-2 ring-ink">
                    <img src={p.image} alt="" className="h-full w-full scale-150 object-cover" />
                  </span>
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <p className="label text-bone/45">Complete trio</p>
                <p className="display mt-0.5 truncate text-[21px] text-bone">
                  Nocturne <em>Parure</em>
                </p>
              </div>
              <p className="text-[13px] font-medium text-bone">
                <Price value={products.reduce((a, p) => a + p.price, 0)} />
              </p>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-bone/10 pt-3">
            <p className="text-[11.5px] text-bone/55">
              {count} item{count === 1 ? '' : 's'} · <Price value={subtotal} />
            </p>
            <button
              type="button"
              onClick={() => {
                setToastVisible(false);
                bagStore.setOpen(true);
              }}
              className="label border border-bone/25 bg-ink-3 px-4 py-2 text-bone transition-colors hover:bg-bone hover:text-ink"
            >
              View bag →
            </button>
          </div>
        </div>
      </div>

      {/* Scrim */}
      <div
        aria-hidden
        onClick={() => bagStore.setOpen(false)}
        className={`fixed inset-0 z-50 bg-ink/60 backdrop-blur-[2px] transition-opacity duration-700 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />

      <aside
        aria-label="Shopping bag"
        aria-hidden={!open}
        data-lenis-prevent
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[460px] flex-col bg-ink-2 text-bone transition-transform duration-[900ms] ease-drawer ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-bone/10 px-7 py-6">
          <p className="display text-[34px]">
            Your <em className="text-paraiba">bag</em>
          </p>
          <button type="button" onClick={() => bagStore.setOpen(false)} className="label text-bone/60 hover:text-bone">
            Close ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-4">
          {lines.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="display text-[40px] text-bone/80">
                  Calm <em>surface.</em>
                </p>
                <p className="mt-3 text-[14px] text-bone/60">Your selection is empty — explore the collection below.</p>
                <button
                  type="button"
                  onClick={() => {
                    bagStore.setOpen(false);
                    scrollToHash('#set');
                  }}
                  className="label mt-5 rounded-full border border-bone/25 px-5 py-2.5 text-bone transition-colors hover:bg-bone hover:text-ink"
                >
                  View collection →
                </button>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-bone/10">
              {lines.map((p) => (
                <li key={p.id} className="flex gap-4 py-5">
                  <div className="size-24 shrink-0 overflow-hidden rounded-2xl bg-[#cfcac5]">
                    <img src={p.image} alt="" className="h-full w-full scale-125 object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="label text-bone/40">N°{p.index}</p>
                    <p className="display mt-1 text-[24px]">
                      {p.name[0]} <em>{p.name[1]}</em>
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="label flex items-center rounded-full border border-bone/15 text-bone/70">
                        <button type="button" aria-label="Decrease" className="px-3 py-1.5" onClick={() => bagStore.set(p.id, bag[p.id] - 1)}>
                          −
                        </button>
                        <span className="w-4 text-center tabular-nums">{bag[p.id]}</span>
                        <button type="button" aria-label="Increase" className="px-3 py-1.5" onClick={() => bagStore.set(p.id, bag[p.id] + 1)}>
                          +
                        </button>
                      </div>
                      <p className="text-[14px] text-bone">
                        <Price value={p.price * bag[p.id]} />
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-bone/10 px-7 pt-5 pb-7">
          <div className="flex items-baseline justify-between">
            <p className="label text-bone/50">
              Subtotal · {count} item{count === 1 ? '' : 's'}
            </p>
            <p className="display text-[30px] text-bone">
              <Price value={subtotal} />
            </p>
          </div>
          <p className="mt-1 text-[11.5px] text-bone/45">Complimentary armoured courier delivery and bespoke sizing.</p>
          <button
            type="button"
            disabled={!lines.length}
            onClick={() => setReserved(true)}
            className="glint label mt-5 h-13 w-full rounded-full border border-bone/20 bg-paraiba-deep py-4 text-bone transition-colors hover:bg-[#0e737e] disabled:opacity-30"
          >
            <span className="relative z-10">{reserved ? 'Reservation noted ✓' : 'Proceed to checkout'}</span>
          </button>
          <p className="mt-3 text-center text-[11px] text-bone/45">
            {reserved
              ? 'Private reservation logged — our concierge confirms acquisitions personally.'
              : 'THÉA concept showcase — checkout is disabled.'}
          </p>
        </div>
      </aside>
    </>
  );
}
