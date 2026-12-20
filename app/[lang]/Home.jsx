"use client";
import { use, useState, useRef } from "react";

import { pages, services, servicePaths } from "./routes";
function Mark() {
  return (
    <svg viewBox="0 0 76 76" aria-hidden="true">
      {[0, 22, 44].map((y) => (
        <path
          key={y}
          transform={"translate(0 " + y + ")"}
          d={
            "M" +
            (y === 22 ? 64 : 76) +
            " " +
            (y === 22 ? 2 : 0) +
            " L8 14 C-4 17 -2 34 10 31 L" +
            (y === 22 ? "64 20" : "76 17") +
            "Z"
          }
        />
      ))}
    </svg>
  );
}
export default function Home({ params }) {
  const { lang, path } = use(params),
    slug = path?.join("/") || "",
    ar = lang === "ar",
    t = (en, arabic) => (ar ? arabic : en);
  const [menu, toggle] = useState(false),
    [project, select] = useState(1),
    modal = useRef();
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
  function open(n) {
    select(n);
    modal.current.showModal();
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://threesixteen.me/#agency",
            name: "ThreeSixteen",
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
      <link rel="preload" as="image" href="/work.webp" />
      <header id="top">
        <a className="logo" dir="ltr" href={url("")}>
          <Mark />
          ThreeSixteen
        </a>
        <nav
          className={menu ? "open" : ""}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              toggle(false);
              e.currentTarget.querySelector("details").open = false;
            }
          }}
        >
          {link("about")}
          <details
            className="dropdown"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                e.currentTarget.open = false;
            }}
          >
            <summary>{t("Services", "خدماتنا")} ▾</summary>
            <div>
              {link("services")}
              {servicePaths.map(link)}
              {link("industries")}
            </div>
          </details>
          {["ai", "work", "insights", "contact"].map(link)}
        </nav>
        <a
          className="language"
          href={(ar ? "/en" : "/ar") + (slug ? "/" + slug : "")}
        >
          {t("عربي", "EN")}
        </a>
        <a className="cta" href={url("start-a-project")}>
          {t("Start a Project", "ابدأ مشروعك")} ↗
        </a>
        <button
          className="menu"
          aria-label={t("Menu", "القائمة")}
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? "×" : "☰"}
        </button>
      </header>
      <main>
        {slug ? (
          <div className="pageTitle">
            <a href={url("")}>{t("Home", "الرئيسية")} /</a>
            <h1>{pages[slug][Number(ar)]}</h1>
          </div>
        ) : (
          <section className="hero">
            <small>
              <i />
              {t(
                "AI-driven creative & digital agency",
                "وكالة إبداعية ورقمية مدعومة بالذكاء الاصطناعي",
              )}
            </small>
            <h1>
              {t("Human", "إبداع")}{" "}
              <svg aria-hidden="true" viewBox="0 0 100 100">
                {Array.from({ length: 6 }, (_, i) => (
                  <rect
                    key={i}
                    x="43"
                    width="14"
                    height="100"
                    transform={"rotate(" + i * 30 + " 50 50)"}
                  />
                ))}
              </svg>{" "}
              {t("creativity.", "بشري.")}
              <span className="line">
                {t("AI-driven", "ذكاء اصطناعي")}{" "}
                <span>
                  {t("impact.", "مؤثّر.")}
                  <svg viewBox="0 0 300 30" aria-hidden="true">
                    <path
                      d="M3 25 Q110 -3 296 10 Q120 8 55 27"
                      fill="none"
                      stroke="#245BFF"
                      strokeWidth="5"
                    />
                  </svg>
                </span>
              </span>
            </h1>
            <div id="fan" dir="ltr">
              <div className="tile check" />
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  className={"tile photo p" + n}
                  onClick={() => open(n)}
                >
                  <b>P{n}</b>
                </button>
              ))}
              <div className="tile green">
                <Mark />
              </div>
            </div>
            <div className="actions">
              <a className="cta" href={url("start-a-project")}>
                {t("Start a Project", "ابدأ مشروعك")} ↗
              </a>
              <a href="#work">{t("Explore our work", "اكتشف أعمالنا")} ↓</a>
            </div>
          </section>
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
        {show("about") && (
          <>
            <section id="agency">
              <small>01 / {t("Agency", "الوكالة")}</small>
              <h2>
                {t(
                  "We build brands, digital experiences and AI tools for businesses across the GCC and Lebanon.",
                  "نصمّم الهويات والتجارب الرقمية ونطوّر أدوات الذكاء الاصطناعي للشركات في الخليج ولبنان.",
                )}
              </h2>
            </section>
          </>
        )}
        {show("services") && (
          <section id="services">
            <small>02 / {t("Services", "خدماتنا")}</small>
            {services.map(([en, arabic, desc, translation], i) => (
              <details key={en}>
                <summary>{t(en, arabic)}</summary>
                <p>{t(desc, translation)}</p>
                <a href={url(servicePaths[i])}>
                  {t("Explore", "اكتشف")} {t(en, arabic)} ↗
                </a>
              </details>
            ))}
          </section>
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
        {show("work") && (
          <section id="work">
            <small>
              03 /{" "}
              {t(
                "Selected work · portfolio placeholders",
                "أعمال مختارة · صور مؤقتة",
              )}
            </small>
            <div className="gallery" dir="ltr">
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  className={"photo p" + n}
                  onClick={() => open(n)}
                >
                  <b>P{n}</b>
                </button>
              ))}
            </div>
          </section>
        )}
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
        <More slug={slug} t={t} url={url} />
        {slug !== "start-a-project" && (
          <div className="start">
            <a href={url("start-a-project")}>
              {t("Start a project", "ابدأ مشروعك")} ↗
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
                hello@threesixteen.me{" "}
                <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    d="M3 17 17 3M4 3H17V16"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </a>
            </h2>
          </section>
        )}
      </main>
      <div className="directory">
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
      <dialog aria-label={t("Portfolio", "معرض الأعمال")} ref={modal} dir="ltr">
        <div className={"photo p" + project}>
          <b>P{project}</b>
        </div>
        <button
          className="close"
          aria-label={t("Close", "إغلاق")}
          onClick={() => modal.current.close()}
        >
          ×
        </button>
        <footer>
          <button
            aria-label={t("Previous", "السابق")}
            onClick={() => select(project === 1 ? 3 : project - 1)}
          >
            ←
          </button>
          {t("Portfolio placeholder", "صورة مؤقتة")}
          <button
            aria-label={t("Next", "التالي")}
            onClick={() => select((project % 3) + 1)}
          >
            →
          </button>
        </footer>
      </dialog>
    </>
  );
}

function More({ slug, t, url }) {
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
