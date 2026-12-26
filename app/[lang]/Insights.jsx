import { pages } from "./routes";
import {
  posts,
  articleMap,
  archivePath,
  articlePath,
  pageCount,
  perPage,
  titleFor,
} from "./articles";
import "./insights.css";

function Arrow() {
  return (
    <svg className="icon up" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12h17M12 4l8 8-8 8" />
    </svg>
  );
}

export default function Insights({ lang, slug = "" }) {
  const i = Number(lang === "ar"),
    t = (en, ar) => (i ? ar : en),
    href = (path) => "/" + lang + "/" + path;
  const post = articleMap.get(slug);
  const heading = titleFor(slug || "insights", lang);
  if (post) {
    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: heading,
      inLanguage: lang,
      description: post.intro[i],
      mainEntityOfPage: "https://threesixteen.me" + href(slug),
      author: {
        "@type": "Organization",
        name: "ThreeSixteen",
        url: "https://threesixteen.me/",
      },
      datePublished: post.published,
      dateModified: post.updated,
    };
    return (
      <article className="story">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <a href={href("insights")}>{pages.insights[i]}</a> / {post.category[i]}
        <h1>{heading}</h1>
        <div>
          ThreeSixteen {post.draft && t("· Review draft", "· مسوّدة للمراجعة")}{" "}
          {post.published && (
            <>
              {" "}
              · <time dateTime={post.published}>{post.published}</time>
            </>
          )}
        </div>
        <p className="lead">{post.intro[i]}</p>
        {post.sections.map(([title, text]) => (
          <div key={title[0]}>
            <h2>{title[i]}</h2>
            <p>{text[i]}</p>
          </div>
        ))}
        <a className="cta" href={href(post.service)}>
          {pages[post.service][i]} <Arrow />
        </a>
      </article>
    );
  }
  const number = slug.startsWith("insights/page/")
    ? Number(slug.split("/")[2])
    : 1;
  const start = (number - 1) * perPage;
  return (
    <section id="insights">
      {slug ? (
        <h1>
          {heading}
          <em>.</em>
        </h1>
      ) : (
        <small>07 / {heading}</small>
      )}
      <div className={slug ? "stories" : "stories featured"}>
        {posts
          .slice(start, start + (slug ? perPage : 3))
          .map((entry, index) => (
            <a key={entry.slug} href={href(articlePath(entry))}>
              {!slug && index === 0 && (
                <div className="cover" aria-hidden="true">
                  <img src="/studio.webp" loading="lazy" alt="" />
                </div>
              )}
              <span>
                {entry.category[i]} {entry.draft && t("· Draft", "· مسوّدة")}{" "}
                <Arrow />
              </span>
              <h2>{entry.title[i]}</h2>
              <p>{entry.intro[i]}</p>
            </a>
          ))}
      </div>
      {!slug && (
        <a className="agency-link" href={href("insights")}>
          {t("All insights", "كلّ المقالات")} <Arrow />
        </a>
      )}
      {number > 1 && (
        <a className="agency-link" href={href(archivePath(number - 1))}>
          {t("Newer articles", "مقالات أحدث")}
        </a>
      )}
      {slug && number < pageCount && (
        <a className="agency-link" href={href(archivePath(number + 1))}>
          {t("Older articles", "مقالات أقدم")}
        </a>
      )}
    </section>
  );
}
