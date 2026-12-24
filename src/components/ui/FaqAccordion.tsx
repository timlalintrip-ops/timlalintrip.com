import type { Faq } from "@/content/activities";
import { RichText } from "./RichText";

/** Questions and answers as native disclosure widgets. Emit faqSchema() with the same list. */
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t border-sand-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group border-b border-sand-line py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
            {faq.question}
            <span aria-hidden="true" className="text-2xl text-orange-deep transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 leading-relaxed text-muted [&_a]:font-semibold [&_a]:text-orange-deep [&_a]:underline [&_a]:underline-offset-4">
            <RichText text={faq.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}
