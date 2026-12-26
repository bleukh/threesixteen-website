import Insights from "./Insights";
import Home from "./Home";
export default async function Page({ params }) {
  return (
    <Home params={params}>
      <Insights lang={(await params).lang} />
    </Home>
  );
}
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}
