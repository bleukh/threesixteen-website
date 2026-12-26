"use client";
import { use } from "react";
import { pages, services, servicePaths } from "./routes";
import { Agency, Header, Intro, Icon } from "./Identity";
import Services, { Motif } from "./Services";
import Signature from "./Signature";
import Portfolio from "./Portfolio";

export default function Home({ params }) {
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
  const talk = t("Let’s talk", "لنتحدث");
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
      {show("work") && <link rel="preload" as="image" href="/work.webp" />}
      <Header slug={slug} ar={ar} t={t} link={link} url={url} />
      <main>
        {!slug && <Intro t={t} />}
        {slug && !["services", "work"].includes(slug) && (
          <div className="pageTitle">
            <a href={url("")}>{t("Home", "الرئيسية")} /</a>
            <h1>{pages[slug][Number(ar)]}</h1>
            {serviceIndex >= 0 && <Motif index={serviceIndex} />}
          </div>
        )}
        {!slug && (
          <div className="clients">
            <small>
              {t("Client logos · placeholders", "شعارات العملاء · مؤقتة")}
            </small>
            {[1, 2, 3, 4].map((n) => (
              <strong key={n}>
                {t("Logo", "شعار")} 0{n}
              </strong>
            ))}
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
        {show("ai") && (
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
        <More slug={slug} t={t} />
        {slug !== "start-a-project" && (
          <div className="start">
            <a href={url("start-a-project")}>
              {t("Start a project", "ابدأ مشروعك")} <Icon direction="up" />
            </a>
          </div>
        )}
        {show("contact", "start-a-project") && (
          <section id="contact">
            <small> {talk}</small>
            <p>
              {t(
                "Tell us what you want to achieve, where you operate and when you want to launch.",
                "أخبرنا عن أهداف مشروعك والأسواق التي تستهدفها وموعد الإطلاق المتوقع.",
              )}
            </p>
            <h2 dir="ltr">
              <a href="mailto:hello@threesixteen.me">
                hello@threesixteen.me <Icon direction="up" />
              </a>
            </h2>
          </section>
        )}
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

function More({ slug, t }) {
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
  const articles = [
    [
      t("When does a brand need a refresh?", "متى تحتاج الهوية إلى تحديث؟"),
      t(
        "Put your proposal, homepage and latest campaign side by side. If the promise changes between them, settle the message before changing the logo.",
        "قارن عرضك التجاري بصفحتك الرئيسية وآخر حملة. إذا اختلف الوعد بينها، وحّد الرسالة قبل تغيير الشعار.",
      ),
    ],
    [
      t("Designing for Arabic first", "تصميم يبدأ بالعربية"),
      t(
        "Write the Arabic headline before choosing the layout. Test how it wraps on a phone and keep numbers and email addresses readable in both directions.",
        "اكتب العنوان العربي قبل اختيار التخطيط. اختبر التفاف السطور على الهاتف واتجاه الأرقام وعناوين البريد.",
      ),
    ],
    [
      t("Where should automation start?", "من أين تبدأ الأتمتة؟"),
      t(
        "Choose one repetitive task. Time it for a week, then compare the automated version including the time a person needs to check it.",
        "اختر مهمة متكررة وقس وقتها لأسبوع. قارن ذلك بوقت التنفيذ الآلي مع احتساب وقت المراجعة البشرية.",
      ),
    ],
  ];
  return (
    <>
      {notes[slug] && (
        <section id="policy">
          <p>{notes[slug]}</p>
        </section>
      )}
      {show("about") && (
        <>
          {slug === "about" && (
            <section id="team">
              <small>{t("Our story & team", "قصتنا وفريقنا")}</small>
              <h2>
                {t(
                  "ThreeSixteen brings strategy, design and technology together across three countries.",
                  "تجمع ثري سكستين بين الاستراتيجية والتصميم والتقنية في ثلاث دول.",
                )}
              </h2>
              <p>
                {t(
                  "Team portraits and biographies · placeholder",
                  "صور الفريق ونبذ تعريفية · مساحة مؤقتة",
                )}
              </p>
            </section>
          )}
          <section id="impact">
            <small>05 / {t("Impact", "الأثر")}</small>
            <h2>
              {t("What changed for the client?", "ما الذي تغيّر لدى العميل؟")}
            </h2>
            <p>
              {t(
                "Placeholder for verified project results.",
                "مساحة مخصّصة لنتائج المشاريع الموثّقة.",
              )}
            </p>
          </section>
          <section id="process">
            <small>06 / {t("Why ThreeSixteen", "لماذا ثري سكستين؟")}</small>
            <h2>
              {t(
                "One team, from the first brief to launch.",
                "فريق واحد من الفكرة إلى الإطلاق.",
              )}
            </h2>
            <div className="examples">
              {[
                [
                  t("01. Define", "١. نحدّد"),
                  t(
                    "Agree on the audience, business goal and measure of success.",
                    "نتفق على الجمهور والهدف ومقياس النجاح.",
                  ),
                ],
                [
                  t("02. Create", "٢. نبتكر"),
                  t(
                    "Test concepts in Arabic and English before production.",
                    "نختبر الأفكار بالعربية والإنجليزية قبل الإنتاج.",
                  ),
                ],
                [
                  t("03. Launch", "٣. نطلق"),
                  t(
                    "Track enquiries and refine the campaign using real feedback.",
                    "نتابع الاستفسارات ونطوّر الحملة بناءً على آراء الجمهور.",
                  ),
                ],
              ].map(([title, text]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
          <div className="clients">
            <small>{t("Testimonials", "آراء العملاء")}</small>
            {t(
              "Placeholder for approved client quotes",
              "مساحة لشهادات العملاء المعتمدة",
            )}
          </div>
        </>
      )}
      {show("industries") && (
        <section id="industries">
          <small>07 / {t("Industries", "القطاعات")}</small>
          <h2>
            {t(
              "Luxury, hospitality, real estate, retail and the public sector.",
              "الفخامة والضيافة والعقارات والتجزئة والقطاع العام.",
            )}
          </h2>
        </section>
      )}
      {show("markets", "locations", "about") && (
        <section id="markets">
          <small>08 / {t("Our locations", "مواقعنا")}</small>
          <h2>
            {t("Cyprus · Lebanon · Saudi Arabia", "قبرص · لبنان · السعودية")}
          </h2>
          <p>
            {t(
              "Serving Lebanon and the GCC across Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Oman.",
              "نخدم لبنان والأسواق الخليجية في السعودية والإمارات وقطر والكويت والبحرين وعُمان.",
            )}
          </p>
        </section>
      )}
      {show("insights") && (
        <section id="insights">
          <small>09 / {t("Insights", "مقالات")}</small>
          {articles.map(([title, text]) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{text}</p>
            </details>
          ))}
        </section>
      )}
      {show("contact") && (
        <section id="faq">
          <small>
            10 / {t("Frequently asked questions", "الأسئلة الشائعة")}
          </small>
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
