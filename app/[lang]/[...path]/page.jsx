import { descriptions } from "../descriptions";
import Insights from "../Insights";
import { articleMap, insightPaths, titleFor } from "../articles";
import { pages, servicePaths, services } from "../routes";
import Home from "../Home";
export default async function Page({ params }) {
  const { lang, path } = await params;
  return (
    <Home params={params}>
      {path[0] === "insights" && <Insights lang={lang} slug={path.join("/")} />}
    </Home>
  );
}

export const dynamicParams = false;
export function generateStaticParams() {
  return ["en", "ar"].flatMap((lang) =>
    [...Object.keys(pages), ...insightPaths].map((key) => ({
      lang,
      path: key.split("/"),
    })),
  );
}
export async function generateMetadata({ params }) {
  const { lang, path } = await params;
  const slug = path.join("/");
  const article = articleMap.get(slug);
  const service = services[servicePaths.indexOf(slug)];
  const description =
    article?.intro[Number(lang === "ar")] ??
    descriptions[slug]?.[Number(lang === "ar")] ??
    (service &&
      (lang === "ar"
        ? service[3] + " مع ثري سكستين في الخليج ولبنان."
        : service[2] +
          " from ThreeSixteen for brands across the GCC and Lebanon."));
  const title =
    (pages[slug]?.[Number(lang === "ar")] ?? titleFor(slug, lang)) +
    " | ThreeSixteen";
  return {
    title,
    ...(description ? { description } : {}),
    openGraph: {
      title,
      description,
      locale: lang === "ar" ? "ar_SA" : "en_GB",
      siteName: "ThreeSixteen",
      type: article ? "article" : "website",
      url: "/" + lang + "/" + slug,
    },
    alternates: {
      canonical: "/" + lang + "/" + slug,
      languages: {
        en: "/en/" + slug,
        ar: "/ar/" + slug,
        "x-default": "/en/" + slug,
      },
    },
  };
}
