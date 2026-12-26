"use client";
import { use } from "react";
import { pages, services, servicePaths } from "./routes";
import { Agency, Header, Intro, Icon } from "./Identity";
import Services, { Motif } from "./Services";
import { Industries, Markets } from "./Region";
import Launch from "./Launch";
import Signature from "./Signature";
import Portfolio from "./Portfolio";

export default function Home({ params, children }) {
  const { lang, path } = use(params),
    slug = path?.join("/") || "",
    ar = lang === "ar",
    t = (en, arabic) => (ar ? arabic : en);
  const url = (key) => "/" + lang + (key ? "/" + key : "");
  const link = (key) => (
    <a
      key={key}
      href={url(key)}
      aria-current={slug === key ? "page" : undefined}
    >
      {pages[key][Number(ar)]}
    </a>
  );
  const show = (...keys) => !slug || keys.includes(slug);
  const serviceIndex = servicePaths.indexOf(slug);

  return (
    <div id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://threesixteen.me/#agency",
            name: "ThreeSixteen",
            logo: "https://threesixteen.me/ThreeSixteen_Logo.svg",
            url: "https://threesixteen.me/",
            areaServed: [
              "Saudi Arabia",
              "United Arab Emirates",
              "Qatar",
              "Oman",
              "Bahrain",
              "Kuwait",
              "Lebanon",
            ],
          }),
        }}
      />
      {show("work") && (
        <link
          rel="preload"
          as="image"
          href={slug ? "/work.webp" : "/hero.webp"}
        />
      )}
      {serviceIndex >= 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              provider: { "@id": "https://threesixteen.me/#agency" },
              name: t(...pages[slug]),
              description: t(...services[serviceIndex].slice(2)),
              url: "https://threesixteen.me" + url(slug),
            }),
          }}
        />
      )}
      <a className="skip" href="#main">
        {t("Skip to content", "تخطَّ إلى المحتوى")}
      </a>
      <Header slug={slug} ar={ar} t={t} link={link} url={url} />
      <main id="main">
        {!slug && <Intro t={t} />}
        {slug &&
          !slug.startsWith("insights") &&
          !["services", "work"].includes(slug) && (
            <div className="pageTitle">
              <a href={url("")}>{t("Home", "الرئيسية")} /</a>
              <h1>{pages[slug][Number(ar)]}</h1>
              {serviceIndex >= 0 && <Motif index={serviceIndex} />}
            </div>
          )}
        {show("about") && <Agency t={t} aboutLink={!slug && url("about")} />}
        {show("services") && (
          <Services t={t} url={url} standalone={!!slug} ar={ar} />
        )}
        {serviceIndex >= 0 && slug !== "ai" && (
          <section id="brief">
            <h2>{t(...services[serviceIndex].slice(2))}</h2>
            <p>
              {t(
                "What are you launching? Share the audience, languages and deadline so we can suggest a scope.",
                "ما الذي تستعد لإطلاقه؟ حدّد جمهورك واللغات والموعد لنقترح نطاق العمل.",
              )}
            </p>
            {link("services")}
          </section>
        )}
        {!slug && <Signature ar={ar} t={t} url={url} />}
        {slug === "work" && <Portfolio t={t} ar={ar} standalone />}
        {!slug && <Launch t={t} url={url} />}
        {slug === "ai" && (
          <section id="ai">
            <small>04 / {t("AI solutions", "حلول الذكاء الاصطناعي")}</small>
            <h2>{t("AI, applied.", "تطبيقات الذكاء الاصطناعي")}</h2>
            <div className="examples">
              {[
                [
                  "Customer care",
                  "خدمة العملاء",
                  "Answer routine questions in Arabic and English. Hand complex enquiries to a person with the conversation attached.",
                  "نجيب عن الأسئلة المتكررة بالعربية والإنجليزية ونحوّل الحالات المعقّدة إلى فريقك مع سجلّ المحادثة.",
                ],
                [
                  "Sales",
                  "المبيعات",
                  "Turn a new enquiry into a client brief, assign it to the right team and draft a reply for review.",
                  "نلخّص استفسار العميل ونوجّهه إلى الفريق المختص ونقترح ردّاً للمراجعة.",
                ],
                [
                  "Creative production",
                  "الإنتاج الإبداعي",
                  "Explore campaign concepts and test visual directions before committing to a shoot.",
                  "نستكشف أفكار الحملات ونختبر الأساليب البصرية قبل اعتماد خطة التصوير.",
                ],
              ].map(([en, arabic, desc, translation]) => (
                <article key={en}>
                  <h3>{t(en, arabic)}</h3>
                  <p>{t(desc, translation)}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        <More url={url} slug={slug} t={t}>
          {children}
        </More>
        <section id="outro">
          <img
            loading="lazy"
            src="/ThreeSixteen_Logo.svg"
            width="160"
            height="160"
            alt=""
          />
          {slug !== "start-a-project" && (
            <h2>
              <a href={url("start-a-project")}>
                {t("Start a project", "ابدأ مشروعك")} <Icon direction="up" />
              </a>
            </h2>
          )}
          <p>
            {t(
              "Tell us what you’re launching, where and when.",
              "أخبرنا عن مشروعك والسوق المستهدف وموعد الإطلاق.",
            )}
          </p>
          <a dir="ltr" href="mailto:hello@threesixteen.me">
            hello@threesixteen.me
          </a>
        </section>
      </main>
      <div className="directory">
        <a
          className="footer-brand"
          href={url("")}
          aria-label={t("ThreeSixteen home", "الرئيسية – ثري سكستين")}
        >
          <img src="/ThreeSixteen_Logo.svg" alt="" width="68" height="68" />
        </a>
        {[
          ["about", "services", "ai", "work"],
          ["industries", "markets", "locations", "insights"],
          ["contact", "start-a-project"],
          ["privacy", "terms", "cookies"],
        ].map((group) => (
          <div key={group[0]}>{group.map(link)}</div>
        ))}
      </div>
      <div className="end" role="contentinfo">
        <span dir="ltr">© ThreeSixteen</span>
        <a href="#top">{t("Back to top", "العودة إلى الأعلى")} ↑</a>
      </div>
    </div>
  );
}

function More({ url, slug, t, children }) {
  const show = (...keys) => !slug || keys.includes(slug);
  const notes = {
    privacy: t(
      "Project enquiries open your email app. Send only the details you want to share with our team.",
      "تفتح الاستفسارات تطبيق البريد لديك. أرسل فقط التفاصيل التي ترغب في مشاركتها مع الفريق.",
    ),
    terms: t(
      "The portfolio images are illustrative and do not represent client endorsements.",
      "صور الأعمال توضيحية ولا تمثّل تزكيات من العملاء.",
    ),
    cookies: t(
      "This preview uses no advertising or analytics cookies.",
      "لا تستخدم هذه النسخة ملفات تعريف ارتباط للإعلانات أو التحليلات.",
    ),
  };
  return (
    <>
      {notes[slug] && (
        <section id="policy">
          <p>{notes[slug]}</p>
        </section>
      )}

      {slug === "about" && (
        <>
          <Launch t={t} url={url} />
        </>
      )}
      {show("industries") && <Industries t={t} url={url} />}
      {show("markets", "locations", "about") && <Markets t={t} slug={slug} />}
      {children}
      {show("contact") && (
        <section id="faq">
          <small>
            08 / {t("Frequently asked questions", "الأسئلة الشائعة")}
          </small>
          <details>
            <summary>
              {t(
                "What should we include in a project brief?",
                "ماذا نذكر في موجز المشروع؟",
              )}
            </summary>
            <p>
              {t(
                "Share your business goal, audience, markets and launch date. Include any brand guidelines, budget range and people who need to approve the work.",
                "أرسل هدفك وجمهورك والأسواق وموعد الإطلاق، وأرفق دليل الهوية ونطاق الميزانية وأسماء المسؤولين عن الموافقة إن توفّرت.",
              )}
            </p>
          </details>
          <details>
            <summary>
              {t(
                "How do you estimate cost and timing?",
                "كيف تحدّدون التكلفة والمدة؟",
              )}
            </summary>
            <p>
              {t(
                "We scope the deliverables, languages, production needs and review rounds. For a fixed launch date, we can separate essentials from work that can follow later.",
                "نحدّد المطلوب واللغات واحتياجات الإنتاج وجولات المراجعة. إذا كان موعد الإطلاق ثابتاً، نرتّب الأولويات ونفصل الضروري عمّا يمكن تأجيله.",
              )}
            </p>
          </details>
          <details>
            <summary>
              {t(
                "Where does AI fit into a campaign?",
                "ما دور الذكاء الاصطناعي في الحملة؟",
              )}
            </summary>
            <p>
              {t(
                "We can explore visual directions and draft variations with AI. Our creative team selects the direction and reviews the copy, imagery and cultural context before launch.",
                "نستخدم الذكاء الاصطناعي لاستكشاف اتجاهات بصرية واقتراح صيغ مختلفة. يختار الفريق الإبداعي الاتجاه ويراجع النصوص والصور وملاءمتها الثقافية قبل الإطلاق.",
              )}
            </p>
          </details>
          <details>
            <summary>
              {t(
                "Can we launch in both languages?",
                "هل يمكن إطلاق المشروع باللغتين؟",
              )}
            </summary>
            <p>
              {t(
                "Yes. We plan Arabic and English copy, layouts and search terms together.",
                "نعم، نخطط للمحتوى والتصميم وكلمات البحث باللغتين معاً.",
              )}
            </p>
          </details>
          <details>
            <summary>
              {t("How do we send an RFP?", "كيف نرسل طلب تقديم عروض؟")}
            </summary>
            <p>
              {t(
                "Email the scope, submission deadline and procurement contact to hello@threesixteen.me.",
                "أرسل نطاق العمل والموعد النهائي وبيانات مسؤول المشتريات إلى hello@threesixteen.me.",
              )}
            </p>
          </details>
        </section>
      )}
      {slug === "start-a-project" && (
        <section id="brief">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const body = Array.from(
                new FormData(e.currentTarget),
                ([key, value]) => key + ": " + value,
              ).join("\n");
              window.location.href =
                "mailto:hello@threesixteen.me?subject=ThreeSixteen&body=" +
                encodeURIComponent(body);
            }}
          >
            {[
              t("Company", "الشركة"),
              t("Project goals", "أهداف المشروع"),
              t("Budget range (optional)", "الميزانية (اختياري)"),
              t("Timeline (optional)", "المدة (اختياري)"),
            ].map((label, i) => (
              <label key={label}>
                {label}
                <input required={i < 2} name={label} maxLength={250} />
              </label>
            ))}
            <button className="cta">
              {t("Open brief in email app", "فتح الطلب في تطبيق البريد")} ↗
            </button>
          </form>
        </section>
      )}
    </>
  );
}
