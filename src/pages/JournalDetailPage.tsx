import {JOURNAL_ARTICLES, type JournalArticle} from '../data/content';
import {Link, useRouter} from '../lib/router';
import {SeoHead} from '../components/SeoHead';
import {SiteImage} from '../components/SiteImage';

export function JournalDetailPage({article}: {article: JournalArticle}) {
  const {navigate} = useRouter();
  const others = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription,
      author: {
        '@type': 'Organization',
        name: article.reviewerLabel,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Zoldani Auto Salon',
      },
    },
    ...(article.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        pathname={`/journal/${article.slug}`}
        jsonLd={jsonLd}
      />

      <article>
        <section className="salon-section bg-[#101010] text-[#F4F2ED]">
          <div className="salon-container max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-[12px] text-[#A7A7A0]">
              <Link to="/" className="hover:text-[#F4F2ED]">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/journal" className="hover:text-[#F4F2ED]">Journal</Link>
              <span className="mx-2">/</span>
              <span className="text-[#F4F2ED]">{article.category}</span>
            </nav>

            <p className="mt-6 text-[12px] text-[#A7A7A0]">
              {article.category} · {article.readTime} · Reviewed by {article.reviewerLabel}
            </p>
            <h1 className="type-hero mt-3 text-[#F4F2ED]">{article.title}</h1>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.6] text-[#A7A7A0]">
              {article.excerpt}
            </p>

            <div className="mt-10 aspect-[16/9] overflow-hidden rounded-[12px] bg-[#181818]">
              <SiteImage
                src={article.image}
                alt={article.imageAlt}
                priority
                className="h-full w-full"
              />
            </div>
          </div>
        </section>

        <section className="salon-section bg-[#F4F2ED] text-[#141413]">
          <div className="salon-container max-w-3xl space-y-10">
            {article.sections.map((section) => (
              <div key={section.heading} className="space-y-4">
                <h2 className="type-h2 text-[#141413]">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-[16px] leading-[1.7] text-[#52524E]">
                    {p}
                  </p>
                ))}
              </div>
            ))}

            {article.faqs.length > 0 && (
              <div className="hairline-t-light pt-10">
                <h2 className="type-h2 text-[#141413]">Common questions</h2>
                <div className="mt-5 divide-y divide-black/12 border-y border-black/12">
                  {article.faqs.map((faq) => (
                    <details key={faq.question} className="py-5">
                      <summary className="cursor-pointer list-none font-display text-[17px] font-medium text-[#141413]">
                        {faq.question}
                      </summary>
                      <p className="mt-3 text-[15px] leading-[1.65] text-[#52524E]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] bg-[#E9E6DF] p-7">
              <div>
                <h3 className="type-h3 text-[#141413]">Need advice for your specific vehicle?</h3>
                <p className="mt-1 text-[14px] text-[#52524E]">
                  Send your make, model, and driving habits for a tailored recommendation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/#quote')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#101010] px-6 text-[13px] font-semibold text-[#F4F2ED] hover:bg-[#242424]"
              >
                Request a Quote
              </button>
            </div>

            <div className="hairline-t-light pt-10">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#52524E]">
                Continue Reading
              </p>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {others.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/journal/${item.slug}`}
                    className="block rounded-[10px] bg-[#E9E6DF] p-6 transition-colors hover:bg-[#DFDCD3]"
                  >
                    <p className="text-[12px] text-[#52524E]">
                      {item.category} · {item.readTime}
                    </p>
                    <h3 className="type-h3 mt-2 text-[#141413]">{item.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
