import { getContent, type Locale } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/**
 * The questions, as a stack of native `<details>`.
 *
 * No state and no script: the browser owns open and closed, which means the
 * answers are reachable by find-in-page and by a keyboard before any bundle
 * has loaded. The panel animation is the `grid-template-rows` trick in
 * `globals.css`, so an answer of any length opens to its own height without
 * a measured pixel value.
 *
 * Opening one does three things at once, on purpose: the panel grows to
 * the answer's own height, an amber hairline draws itself down the left of
 * the row to tie the two together, and the answer rises into the room a
 * beat later rather than being there the instant it exists.
 *
 * They are deliberately not an exclusive accordion. Closing the answer a
 * reader is in the middle of because they opened another one is the browser
 * fighting them, and nothing is gained by it.
 */
export function Faq({ locale }: { locale: Locale }) {
  const { faq, sectionLabels } = getContent(locale);

  return (
    <section className="border-t border-line">
      <div className="shell grid gap-x-16 gap-y-12 py-24 sm:py-32 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>{sectionLabels.faq}</SectionLabel>
          <h2 className="mt-6 text-balance font-display text-3xl leading-tight tracking-[-0.02em] text-parchment sm:text-4xl">
            {faq.headline}
          </h2>
          <p className="mt-4 max-w-[36ch] text-pretty leading-relaxed text-parchment-dim">
            {faq.intro}
          </p>
        </Reveal>

        <div className="border-t border-line">
          {faq.items.map((item) => (
            <Reveal as="div" key={item.question} reveal="row" className="relative">
              <span
                aria-hidden
                className="rule-draw absolute inset-x-0 bottom-0 h-px bg-line"
              />
              <details className="group relative">
                {/* The spine of the open answer: it draws itself down the
                    left of the row as the panel opens, and withdraws when
                    it closes. It is the one mark that says which question
                    the text underneath belongs to. */}
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 top-0 w-px origin-top scale-y-0 bg-amber transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:scale-y-100"
                />

                <summary className="flex items-start justify-between gap-8 py-6 pl-0 text-left transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:pl-6">
                  <h3 className="font-display text-lg text-parchment transition-colors duration-300 group-hover:text-amber-soft group-open:text-amber-soft sm:text-xl">
                    {item.question}
                  </h3>

                  {/* A plus that turns into a cross. Two rules rather than an
                      icon font, so the stroke matches the hairlines around
                      it exactly. */}
                  <span
                    aria-hidden
                    className="accordion-sign relative mt-2 h-3 w-3 shrink-0 text-amber"
                  >
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                  </span>
                </summary>

                <div className="accordion-panel">
                  {/* The answer does not appear with the panel: the panel
                      opens, and the words arrive into the room it made.
                      That half-beat is what stops a long answer from
                      reading as a jump. */}
                  <div className="overflow-hidden pb-7 pl-0 pr-10 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:pl-6">
                    <p className="max-w-[62ch] translate-y-3 text-pretty leading-relaxed text-parchment-dim opacity-0 transition-[opacity,transform] delay-150 duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:translate-y-0 group-open:opacity-100">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
