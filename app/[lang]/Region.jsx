"use client";
import { useEffect, useRef, useState } from "react";
import { pages } from "./routes";
import { Icon } from "./Identity";
import "./region.css";

const sectors = [
  [
    "Luxury",
    "الفخامة",
    "Brand identity and art direction for a fragrance launch.",
    "هوية بصرية وإخراج فني لإطلاق عطر جديد.",
    "services/branding",
  ],
  [
    "Hospitality",
    "الضيافة",
    "Turn a hotel campaign into direct bookings with a bilingual reservation flow.",
    "نربط حملة الفندق بمسار حجز مباشر باللغتين.",
    "services/web-development",
  ],
  [
    "Real estate",
    "العقارات",
    "Take buyers from a first look at a floor plan to a booked viewing.",
    "نرافق المشتري من استكشاف المخطط إلى حجز موعد للمعاينة.",
    "services/digital-marketing",
  ],
  [
    "Retail",
    "التجزئة",
    "Connect a seasonal collection to the store with shoppable social content.",
    "نربط تشكيلة الموسم بالمتجر عبر محتوى يتيح الشراء مباشرة.",
    "services/social-media",
  ],
  [
    "Public sector",
    "القطاع العام",
    "Explain a new public service with accessible guides in Arabic and English.",
    "نشرح الخدمات الحكومية الجديدة بأدلّة سهلة الاستخدام بالعربية والإنجليزية.",
    "services/strategy",
  ],
];
export function Industries({ t, url }) {
  const [active, select] = useState(0);
  const pinned = useRef(false);
  const sector = sectors[active];
  return (
    <section id="industries" aria-label={t("Industries", "القطاعات")}>
      <div>
        <small>05 / {t("Industries", "القطاعات")}</small>
        <div
          className="sectors"
          onMouseLeave={() => {
            pinned.current = false;
          }}
        >
          {sectors.map(([en, ar], i) => (
            <button
              key={en}
              aria-pressed={active === i}
              onMouseEnter={() => {
                if (!pinned.current) select(i);
              }}
              onClick={() => {
                pinned.current = true;
                select(i);
              }}
            >
              <span>0{i + 1}</span>
              {t(en, ar)}
              <Icon direction="up" />
            </button>
          ))}
        </div>
      </div>
      <div className="sector-image" data-index={active}>
        <img
          src="/sectors.webp"
          width="1254"
          height="1254"
          alt=""
          loading="lazy"
          decoding="async"
        />
        {active === 4 && <img src="/studio.webp" alt="" />}
      </div>
      <div className="sector-note" aria-live="polite">
        <p>{t(sector[2], sector[3])}</p>
        <a className="agency-link" href={url(sector[4])}>
          {t(...pages[sector[4]])} <Icon direction="up" />
        </a>
      </div>
    </section>
  );
}

const places = [
  ["Cyprus", "قبرص", "Asia/Nicosia", 147, 111],
  ["Lebanon", "لبنان", "Asia/Beirut", 190, 143],
  ["Saudi Arabia", "السعودية", "Asia/Riyadh", 414, 353],
];
const clocks = places.map(
  ([, , timeZone]) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
    }),
);
function Clocks({ t }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    let id;
    function update() {
      clearTimeout(id);
      if (document.hidden) return;
      setNow(new Date());
      id = setTimeout(update, 60000 - (Date.now() % 60000));
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(id);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <div className="clocks">
      {places.map(([en, ar], i) => (
        <div key={en}>
          <i />
          {t(en, ar)}
          <bdi dir="ltr">{now ? clocks[i].format(now) : "––:––"}</bdi>
        </div>
      ))}
    </div>
  );
}
export function Markets({ t, slug }) {
  return (
    <section id="markets">
      <div>
        <small>06 / {t("Our locations", "مواقعنا")}</small>
        <h2>
          {slug === "locations"
            ? t("Local time", "التوقيت المحلي")
            : t("Lebanon & the GCC", "لبنان والخليج")}
          <em>.</em>
        </h2>
        <p>
          {slug === "locations"
            ? t(
                "Planning a call with our team? Check the local time in each country before sending your preferred meeting times.",
                "هل ترغب في لقاء فريقنا؟ راجع التوقيت المحلي في كل بلد قبل اقتراح موعد الاجتماع.",
              )
            : t(
                "Our teams in Cyprus, Lebanon and Saudi Arabia plan campaigns for Lebanon, Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Oman.",
                "تخطّط فرقنا في قبرص ولبنان والسعودية لحملات في لبنان والسعودية والإمارات وقطر والكويت والبحرين وعُمان.",
              )}
        </p>
        <Clocks t={t} />
      </div>
      <div className="region-map" aria-hidden="true">
        <img src="/region.svg" alt="" loading="lazy" width="630" height="420" />
        <svg viewBox="0 0 630 420">
          <path
            d="M147 111Q175 94 190 143Q410 68 414 353"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {places.map(([en, ar, , x, y], i) => (
            <g key={en} transform={"translate(" + x + " " + y + ")"}>
              <circle r="10" stroke="black" strokeWidth="3" />
              <foreignObject
                x={i === 0 ? -90 : -80}
                y={i === 0 ? -53 : 16}
                width="160"
                height="40"
              >
                <div>{t(en, ar)}</div>
              </foreignObject>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
