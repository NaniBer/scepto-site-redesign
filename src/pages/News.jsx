import { useEffect } from "react";
import { Link } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { useContent } from "../data/ContentContext";
import { formatNewsDate, newsItems, newsPath } from "../data/news.js";

export function NewsCard({ item, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  return (
    <Link to={newsPath(item)} className="group panel-light overflow-hidden flex flex-col h-full">
      {item.img && (
        <div className="zoom aspect-[16/10] overflow-hidden bg-linelight/40">
          <img src={item.img} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-5 md:p-6 flex flex-col flex-1">
        {item.date && (
          <time dateTime={item.date} className="text-xs font-medium uppercase tracking-[0.14em] text-amber-ink">
            {formatNewsDate(item.date)}
          </time>
        )}
        <Heading className="font-display font-semibold text-lg md:text-xl text-inklight mt-2 leading-snug tracking-tight group-hover:text-arc transition-colors">
          {item.title}
        </Heading>
        {item.summary && <p className="text-sm font-light text-mistlight mt-3 leading-relaxed">{item.summary}</p>}
        <span className="mt-auto pt-5 text-sm font-medium text-inklight inline-flex items-center gap-2">
          Read more
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

export default function News() {
  const content = useContent();
  const items = newsItems(content);

  useEffect(() => {
    document.title = "News — Scepto Import PLC";
  }, []);

  return (
    <>
      <PageHero
        title={
          <>
            News & <span className="text-volt">updates.</span>
          </>
        }
        lead="Projects, partnerships, media features and product news from Scepto Import PLC."
      />
      <section className="bg-paper text-inklight py-12 md:py-16">
        <div className="shell">
          {items.length ? (
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {items.map((item, i) => (
                <li key={newsPath(item)}>
                  <Reveal delay={Math.min(i, 5) * 80} className="h-full">
                    <NewsCard item={item} />
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-mistlight font-light py-10">News is coming soon. Check back shortly.</p>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
