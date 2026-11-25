import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import PageHero from "../components/PageHero";
import { useContent } from "../data/ContentContext";
import { formatNewsDate, newsItems, newsParagraphs, newsPath, newsSlug, youtubeEmbed } from "../data/news.js";
import { NewsCard } from "./News.jsx";

export default function NewsDetail() {
  const { slug } = useParams();
  const content = useContent();
  const items = newsItems(content);
  const item = items.find((entry) => newsSlug(entry) === slug);
  const more = items.filter((entry) => entry !== item).slice(0, 3);

  useEffect(() => {
    document.title = `${item?.title || "News"} — Scepto Import PLC`;
  }, [item?.title]);

  if (!item) {
    return (
      <>
        <PageHero crumbs={[{ label: "News", to: "/news" }, { label: "Not found" }]} title="We couldn't find that story." />
        <section className="bg-paper text-inklight py-12 md:py-16">
          <div className="shell">
            <Link to="/news" className="btn-volt">Back to all news</Link>
          </div>
        </section>
      </>
    );
  }

  const embed = youtubeEmbed(item.video);
  const paragraphs = newsParagraphs(item.body);

  return (
    <>
      <PageHero
        crumbs={[{ label: "News", to: "/news" }, { label: item.title }]}
        image={item.img}
        title={item.title}
        lead={item.summary}
      >
        {item.date && (
          <time dateTime={item.date} className="block text-sm text-mist mt-5">
            {formatNewsDate(item.date)}
          </time>
        )}
      </PageHero>
      <article className="bg-paper text-inklight py-12 md:py-16">
        <div className="shell max-w-3xl">
          {item.img && !embed && (
            <img src={item.img} alt={item.title} className="w-full rounded-2xl object-cover aspect-[16/9] mb-10" />
          )}
          <div className="space-y-5 text-lg font-light leading-relaxed text-inklight/90">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {embed && (
            <div className="mt-10 aspect-video rounded-2xl overflow-hidden bg-inklight">
              <iframe
                src={embed}
                title={item.title}
                className="w-full h-full"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          {item.link && (
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="btn-volt mt-10">
              Read the full story
            </a>
          )}
        </div>
      </article>
      {more.length > 0 && (
        <section className="bg-white text-inklight py-12 md:py-16">
          <div className="shell">
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight">More news</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-8">
              {more.map((entry) => (
                <li key={newsPath(entry)}>
                  <NewsCard item={entry} headingLevel={3} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
