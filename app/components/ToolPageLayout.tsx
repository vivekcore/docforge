import Breadcrumbs from "./Breadcrumbs";
import RelatedTools from "./RelatedTools";
import type { ReactNode } from "react";

export default function ToolPageLayout({
  title,
  description,
  children,
  howItWorks,
  faqs,
  relatedCategory,
  currentSlug,
}: {
  title: string;
  description: string;
  children: ReactNode;
  howItWorks?: string[];
  faqs?: { q: string; a: string }[];
  relatedCategory: string;
  currentSlug: string;
}) {
  const segments = ["tools", currentSlug];

  return (
    <div className="animate-fade-in">
      <div className="tool-container py-12 lg:py-16">
        <Breadcrumbs segments={segments} />

        <div className="mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
            {title}
          </h1>
          <p className="mt-2 text-sm text-text-secondary max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>

        <div className="rounded-xl border border-border-light bg-raised p-5 sm:p-8">
          {children}
        </div>

        {(howItWorks || faqs) && (
          <div className="mt-12 max-w-3xl prose-invert">
            {howItWorks && howItWorks.length > 0 && (
              <section className="mb-12">
                <h2>How It Works</h2>
                <ol className="list-decimal pl-5 space-y-3">
                  {howItWorks.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </section>
            )}

            {faqs && faqs.length > 0 && (
              <section>
                <h2>Frequently Asked Questions</h2>
                {faqs.map((faq, i) => (
                  <div key={i} className="mb-6 last:mb-0">
                    <h3>{faq.q}</h3>
                    <p>{faq.a}</p>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        <RelatedTools category={relatedCategory} currentSlug={currentSlug} />
      </div>
    </div>
  );
}
