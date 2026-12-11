import {useState, type FormEvent} from 'react';
import {brand, footer} from '../content';
import {useFitText} from '../hooks/useFitText';
import {scrollToHash} from '../lib/scroll';

export function Footer() {
  const word = useFitText<HTMLSpanElement>();
  const [requested, setRequested] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setRequested(true);
  };

  return (
    <footer className="relative overflow-hidden bg-ink px-5 pt-[clamp(48px,7vh,84px)] pb-8 text-bone md:px-10">
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6">
            <p className="display text-[clamp(34px,3.6vw,56px)]">
              Reserve a private <em className="text-paraiba">salon</em>
            </p>
            {requested ? (
              <p className="mt-6 max-w-[440px] border-b border-paraiba/40 pb-3 text-[15px] text-bone/85">
                Thank you — our private concierge will be in touch shortly.
              </p>
            ) : (
              <form className="mt-6 flex max-w-[440px] items-center border-b border-bone/25 pb-2" onSubmit={onSubmit}>
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  aria-label="Email"
                  className="flex-1 bg-transparent py-2 text-[14.5px] text-bone placeholder:text-bone/50 focus:outline-none"
                />
                <button type="submit" className="label text-bone/80 transition-colors hover:text-paraiba">
                  Inquire →
                </button>
              </form>
            )}
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-5 md:col-start-8 md:gap-12">
            {footer.columns.map(([title, links]) => (
              <div key={title}>
                <p className="label text-bone/55">{title}</p>
                <ul className="mt-4 space-y-2.5">
                  {links.map((l) => (
                    <li key={l}>
                      <a
                        href="#set"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToHash('#set');
                        }}
                        className="text-[14px] text-bone/85 transition-colors hover:text-paraiba"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[clamp(40px,6vh,72px)]" aria-hidden>
          <span ref={word} className="display inline-block leading-[0.88] whitespace-nowrap text-bone">
            TH<em className="text-paraiba">É</em>A
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-bone/15 pt-6 text-[12px] text-bone/55 md:flex-row md:justify-between">
          <p>
            © 2026 {brand.name} · Designed and developed by m4tech
          </p>
          <p className="max-w-[60ch]">{footer.concept}</p>
        </div>
      </div>
    </footer>
  );
}
