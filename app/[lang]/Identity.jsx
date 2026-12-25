import { useEffect, useRef, useState } from "react";
import { servicePaths } from "./routes";

const paths = {
  arrow: "M3 12h17M12 4l8 8-8 8",
  menu: "M1 7h22M1 17h22",
  close: "m5 5 14 14M5 19 19 5",
  chevron: "m6 9 6 6 6-6",
};
export function Icon({ name = "arrow", direction = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={"icon " + direction} aria-hidden="true">
      {name === "globe" ? (
        <>
          <circle cx="12" cy="12" r="10" />
          <ellipse cx="12" cy="12" rx="4.3" ry="10" />
          <path d="M2 12h20" />
        </>
      ) : (
        <path d={paths[name]} />
      )}
    </svg>
  );
}

export function Header({ slug, ar, t, url, link }) {
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(!slug);
  const header = useRef(null),
    dropdown = useRef(null),
    toggle = useRef(null);

  function close() {
    setMenu(false);
    dropdown.current.open = false;
  }
  useEffect(() => {
    function outside(e) {
      if (!header.current.contains(e.target)) close();
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  useEffect(() => {
    const intro = document.getElementById("intro");
    if (!intro || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setDark(entry.intersectionRatio >= 0.15),
      { threshold: 0.15 },
    );
    observer.observe(intro);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={header}
      className={dark ? "night" : ""}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (dropdown.current.open) {
          dropdown.current.open = false;
          dropdown.current.querySelector("summary").focus();
        } else if (menu) {
          setMenu(false);
          toggle.current.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
    >
      <div className="bar">
        <a
          className="brand"
          dir="ltr"
          href={url("")}
          aria-label={t("ThreeSixteen home", "الرئيسية – ثري سكستين")}
        >
          {dark ? (
            <span className="wordmark">ThreeSixteen</span>
          ) : (
            <img src="/ThreeSixteen_Logo.svg" width="56" height="56" alt="" />
          )}
        </a>
        <div className="tools">
          <a
            className="language"
            href={(ar ? "/en" : "/ar") + (slug ? "/" + slug : "")}
            lang={ar ? "en" : "ar"}
          >
            <Icon name="globe" />
            {t("عربي", "EN")}
          </a>
          <a className="cta" href={url("start-a-project")}>
            {t("Start a project", "ابدأ مشروعك")} <Icon direction="up" />
          </a>
          <button
            ref={toggle}
            className="mobile"
            aria-controls="primary"
            aria-label={t("Menu", "القائمة")}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <Icon name={menu ? "close" : "menu"} />
          </button>
        </div>
        <nav id="primary" className={menu ? "open" : ""}>
          {link("about")}
          <details
            ref={dropdown}
            className="dropdown"
            onBlur={(e) => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
                e.currentTarget.open = false;
            }}
          >
            <summary>
              {t("Services", "خدماتنا")} <Icon name="chevron" />
            </summary>
            <div>
              <a href={url("services")}>
                {t("All services", "جميع الخدمات")} <Icon direction="up" />
              </a>
              {servicePaths.map(link)}
              {link("industries")}
            </div>
          </details>
          {["ai", "work", "insights", "contact"].map(link)}
        </nav>
      </div>
    </header>
  );
}

export function Intro({ t }) {
  return (
    <section id="intro" className="night">
      <div className="stage">
        <div className="eyebrow">
          <span className="stripes" dir="ltr" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          {t(
            "AI-driven creative & digital agency",
            "وكالة إبداعية ورقمية مدعومة بالذكاء الاصطناعي",
          )}
        </div>
        <h1>
          <span className="words">
            <span>{t("Human", "إبداع")}</span>{" "}
            <span aria-hidden="true" className="inset p3" />{" "}
            <span>{t("creativity.", "بشري.")}</span>
          </span>{" "}
          <span className="words">
            <span>{t("AI-driven", "ذكاء اصطناعي")}</span>{" "}
            <span aria-hidden="true" className="inset p1" />{" "}
            <em>
              {t("impact.", "مؤثّر.")}
              <svg
                className="ink"
                viewBox="0 0 310 44"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M5 33Q91 0 298 8Q226 8 73 38Q163 18 287 18"
                  stroke="currentColor"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </em>
          </span>
        </h1>
        <p>
          {t(
            "We build brands, campaigns and digital experiences across the GCC and Lebanon.",
            "نبني العلامات التجارية ونصمّم الحملات والتجارب الرقمية في الخليج ولبنان.",
          )}
        </p>
        <a className="cta" href="#work">
          {t("Explore our work", "اكتشف أعمالنا")} <Icon direction="down" />
        </a>
      </div>
      <div className="base">
        <div className="locations">
          <Icon name="globe" />
          {t("Cyprus", "قبرص")}
          <i />
          {t("Lebanon", "لبنان")}
          <i />
          {t("Saudi Arabia", "السعودية")}
        </div>
        <a href="#agency">
          {t("Scroll to discover", "اكتشف المزيد")} <Icon direction="down" />
        </a>
      </div>
    </section>
  );
}

// Trigger each entrance once, leaving the content visible without JavaScript.
export function useEntrance() {
  const ref = useRef(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("entered");
      observer.disconnect();
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export function Agency({ t, aboutLink }) {
  const photo = useEntrance();
  return (
    <section id="agency" className="studio">
      <img
        ref={photo}
        src="/studio.webp"
        alt=""
        width="1983"
        height="793"
        loading="lazy"
      />
      <div>
        <small>01 / {t("Agency", "الوكالة")}</small>
        <h2>
          {t("Before the", "قبل")} <br />
          {t("first sketch", "أوّل خطّ")}
          <em>.</em>
        </h2>
        <p>
          {t(
            "We start with a question. What do you want people to remember about your brand?",
            "نبدأ كلّ مشروع بسؤال واحد. ما الذي تريد أن يتذكّره الناس عن علامتك؟",
          )}
        </p>
        {aboutLink && (
          <a className="agency-link" href={aboutLink}>
            {t("About ThreeSixteen", "تعرّف على ثري سكستين")}
            <Icon direction="up" />
          </a>
        )}
      </div>
    </section>
  );
}

export function Steps({ prev, next, move }) {
  return (
    <div className="steps">
      <button aria-label={prev} onClick={() => move(-1)}>
        <Icon direction="prev" />
      </button>
      <button aria-label={next} onClick={() => move(1)}>
        <Icon direction="next" />
      </button>
    </div>
  );
}
