import { useEffect, useRef, useState } from "react";
import { Icon } from "./Identity";
import "./launch.css";

const stages = [
  [
    "Brief",
    "الفكرة",
    "Launch a citrus soda in Beirut and Riyadh. Our strategists start with one challenge. How do you make a cold drink feel refreshing before anyone tastes it?",
    "نريد إطلاق مشروب حمضيات في بيروت والرياض. يبدأ فريق الاستراتيجية بسؤال واحد. كيف ننقل إحساس الانتعاش قبل الرشفة الأولى؟",
  ],
  [
    "Design",
    "التصميم",
    "We use AI to try different lighting and colour combinations. Our art director picks the strongest contrast and checks that the label stays legible.",
    "نجرّب الإضاءة والألوان بالذكاء الاصطناعي. يختار المدير الفنّي التباين الأقوى ويتأكّد من وضوح اسم المنتج على العبوة.",
  ],
  [
    "Launch",
    "الإطلاق",
    "Our writers give each ad its own voice. The media team tests both versions and tracks how many people look for a nearby stockist.",
    "يكتب فريقنا لكلّ إعلان بلغته. يختبر فريق الإعلام النسختين ويتابع عدد الأشخاص الذين يبحثون عن أقرب نقطة بيع.",
  ],
];

function Sketch() {
  return (
    <svg
      className="sketch"
      aria-hidden="true"
      viewBox="0 0 500 500"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.4"
    >
      <g transform="rotate(13 250 250)">
        <path
          className="guides"
          d="M172 40V464M326 40V464M130 57H357M148 444H375M250 32V470"
        />
        <path
          pathLength="1"
          className="draw"
          d="M182 61Q250 51 318 61L317 68Q312 79 326 100L325 413Q325 420 317 428L314 440Q245 450 186 440L182 428L172 414V103Q175 90 183 78L181 63L181 57Q248 50 318 57L318 65Q250 58 182 66M174 100Q245 90 324 100M173 414Q246 425 324 414M184 430Q243 440 316 430M190 102L188 408M310 101L312 408"
        />
        <circle
          className="draw"
          pathLength="1"
          cx="249"
          cy="181"
          r="68"
          stroke="var(--red)"
          strokeWidth="4"
        />
        <path
          className="draw"
          pathLength="1"
          d="M280 120q5-40 41-34q-3 27-41 34Z"
          fill="var(--leaf)"
        />
        <text
          transform="translate(296 395) rotate(-90)"
          textLength="273"
          lengthAdjust="spacingAndGlyphs"
          fontSize="127"
          fontWeight="900"
          strokeWidth="1.7"
        >
          ZING
        </text>
        <path d="M195 404H305M195 408H274M204 413H296" strokeWidth="1" />
      </g>
      <g stroke="var(--blue)" strokeWidth="4" className="notes">
        <path d="M58 148q43-87 118-29l-21 1m21-1l-5-21M371 330q45 14 67 60m-74-43q28 10 34 31M387 139l23-26m-8 43l44-12m-45 33l26 7" />
        <circle cx="92" cy="335" r="42" />
        <circle cx="92" cy="335" r="36" />
        <path d="M91 300v70m-35-35h72m-60-24l48 48m0-48l-48 48" />
      </g>
    </svg>
  );
}

function Can() {
  return (
    <img alt="" src="/zing.webp" loading="lazy" width="570" height="1140" />
  );
}

function Campaign({ stage }) {
  return (
    <div dir="ltr" className={"campaign scene-" + stage} aria-hidden="true">
      <div className="paper">
        <Sketch />
      </div>
      <div className="burst" />
      <div className="pack">
        <Can />
      </div>
      <div className="ad-print ad-print-en" lang="en">
        <b>
          Peel the <br />
          heat.
        </b>
        <Can />
      </div>
      <div className="ad-print ad-print-ar" lang="ar" dir="rtl">
        <b>
          رشفة <br />
          وانتعش.
        </b>
        <Can />
      </div>
    </div>
  );
}

export default function Launch({ t, url }) {
  const ref = useRef(null);
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [tone, setTone] = useState("blue");
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "-15% 0px" },
    );
    observer.observe(ref.current);
    const preference = () => setPlaying(!motion.matches);
    preference();
    motion.addEventListener("change", preference);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", preference);
    };
  }, []);
  useEffect(() => {
    if (!visible || !playing) return;
    const timer = setTimeout(() => {
      if (stage === 1) setPlaying(false);
      setStage(stage + 1);
    }, 5200);
    return () => clearTimeout(timer);
  }, [stage, visible, playing]);
  const action =
    stage === 2
      ? t("Replay", "إعادة")
      : playing
        ? t("Pause", "إيقاف مؤقت")
        : t("Play", "تشغيل");
  return (
    <section
      id="process"
      data-tone={tone}
      data-playing={playing}
      ref={ref}
      className={"launch" + (visible ? " running" : "")}
      style={{ "--tone-color": "var(--" + tone + ")" }}
    >
      <div className="launch-title">
        <small>04 / {t("How we work", "كيف نعمل")}</small>
        <h2>
          {t("From brief", "من الفكرة")} <br />
          {t("to launch", "إلى الإطلاق")}
          <em>.</em>
        </h2>
      </div>
      <div className="showcase">
        <Campaign stage={stage} />
        <div className="legend-line">
          <span>{t("Concept project", "مشروع تجريبي")} · ZING</span>
          <div
            className="swatches"
            role="group"
            aria-label={t("Campaign colour", "لون الحملة")}
          >
            {["blue", "red", "leaf"].map((color, i) => (
              <button
                key={color}
                aria-pressed={tone === color}
                aria-label={
                  t(["Blue", "Red", "Green"], ["أزرق", "أحمر", "أخضر"])[i]
                }
                style={{ "--chip": "var(--" + color + ")" }}
                onClick={() => {
                  setTone(color);
                  if (stage === 0) setStage(1);
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="launch-info">
        <div
          className="stage-nav"
          role="group"
          aria-label={t("Project stages", "مراحل المشروع")}
        >
          {stages.map(([en, arabic], i) => (
            <button
              key={i}
              aria-pressed={i === stage}
              onClick={() => {
                setStage(i);
                setPlaying(false);
              }}
            >
              <b dir="ltr">0{i + 1}</b> {t(en, arabic)}
            </button>
          ))}
          <button
            className="toggle"
            aria-label={action}
            title={action}
            onClick={() => {
              if (stage === 2) setStage(0);
              setPlaying(!playing);
            }}
          >
            <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
              <path
                d={
                  stage === 2
                    ? "M4 10a8 8 0 1 1 1 6M4 4v6h6"
                    : playing
                      ? "M9 5v14M15 5v14"
                      : "M7 4L19 12 7 20Z"
                }
              />
            </svg>
          </button>
        </div>
        <div className="stage-copy" aria-live={playing ? "off" : "polite"}>
          {stages.map(([key, , en, arabic], i) => (
            <p key={key} aria-hidden={i !== stage}>
              {t(en, arabic)}
            </p>
          ))}
        </div>
        <a className="agency-link" href={url("ai")}>
          {t("Explore AI solutions", "اكتشف حلول الذكاء الاصطناعي")}{" "}
          <Icon direction="up" />
        </a>
      </div>
    </section>
  );
}
