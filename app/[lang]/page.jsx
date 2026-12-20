import Home from "./Home";
export default function Page({ params }) {
  return <Home params={params} />;
}
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}
