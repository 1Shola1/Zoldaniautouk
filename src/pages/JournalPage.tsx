import {JOURNAL_ARTICLES} from '../data/content';
import {Link} from '../lib/router';
import {SeoHead} from '../components/SeoHead';
import {SiteImage} from '../components/SiteImage';

export function JournalPage() {
  return (
    <>
      <SeoHead
        title="Journal & Detailing Guides | Zoldani Auto Salon Dunfermline"
        description="Practical guides answering real questions on PPF vs ceramic coating, safe machine polishing, and Scottish winter paint maintenance."
        pathname="/journal"
      />

      <section className="salon-section bg-[#101010] text-[#F4F2ED]">
        <div className="salon-container">
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">
            Journal
          </p>
          <h1 className="type-hero mt-3 max-w-3xl text-[#F4F2ED]">
            Practical surface care guides for Scottish drivers.
          </h1>
          <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.65] text-[#A7A7A0]">
            Clear, hype-free answers explaining what each protection system does, its honest limits, and how to look after it year-round.
          </p>
        </div>
      </section>

      <section className="salon-section bg-[#F4F2ED] text-[#141413]">
        <div className="salon-container">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {JOURNAL_ARTICLES.map((article) => (
              <article key={article.slug} className="group flex flex-col">
                <Link to={`/journal/${article.slug}`} className="block">
                  <div className="aspect-[4/3] overflow-hidden rounded-[10px] bg-[#E9E6DF]">
                    <SiteImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="h-full w-full"
                      imgClassName="object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-[12px] text-[#52524E]">
                    {article.category} · {article.readTime}
                  </p>
                  <h2 className="type-h3 mt-2 text-[#141413] transition-opacity group-hover:opacity-75">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#52524E]">
                    {article.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
