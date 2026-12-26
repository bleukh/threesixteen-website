import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/cairo";
import "../style.css";

export const dynamicParams = false;
export default async function Layout({ children, params }) {
  const { lang } = await params;
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const ar = lang === "ar";
  const title = ar
    ? "ثري سكستين | وكالة إبداعية ورقمية في الخليج ولبنان"
    : "ThreeSixteen | Creative & Digital Agency for the GCC and Lebanon";
  const description = ar
    ? "من السعودية ولبنان وقبرص، نطوّر هويات بصرية ومواقع وحملات تسويقية وحلول ذكاء اصطناعي للشركات في الخليج ولبنان."
    : "Explore branding, web development, digital marketing and AI automation for businesses in the GCC and Lebanon from our teams in Saudi Arabia, Lebanon and Cyprus.";
  return {
    metadataBase: new URL("https://threesixteen.me"),
    title,
    description,
    icons: { icon: "/ThreeSixteen_Logo.svg" },
    robots: { index: false, follow: false },
    alternates: {
      canonical: "/" + lang,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: {
      title,
      description,
      url: "/" + lang,
      locale: ar ? "ar_SA" : "en_GB",
      siteName: "ThreeSixteen",
      type: "website",
    },
  };
}
