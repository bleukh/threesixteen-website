import { pages } from "../routes";
import Home from "../Home";
export default function Page({ params }) {
  return <Home params={params} />;
}

export const dynamicParams = false;
export function generateStaticParams() {
  return ["en", "ar"].flatMap((lang) =>
    Object.keys(pages).map((key) => ({ lang, path: key.split("/") })),
  );
}
export async function generateMetadata({ params }) {
  const { lang, path } = await params;
  const slug = path.join("/");
  const title = pages[slug][Number(lang === "ar")] + " | ThreeSixteen";
  return {
    title,
    openGraph: { title, url: "/" + lang + "/" + slug },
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
