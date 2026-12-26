import { insightPaths } from "./[lang]/articles";
import { pages } from "./[lang]/routes";
export const dynamic = "force-static";

export default function sitemap() {
  const languages = {
    en: "https://threesixteen.me/en",
    ar: "https://threesixteen.me/ar",
  };
  return [
    "",
    ...[...Object.keys(pages), ...insightPaths].map((key) => "/" + key),
  ].flatMap((path) => {
    const links = { en: languages.en + path, ar: languages.ar + path };
    return Object.values(links).map((url) => ({
      url,
      alternates: { languages: links },
    }));
  });
}
