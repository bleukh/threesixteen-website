import { useEffect, useRef, useState } from "react";
import { services, servicePaths } from "./routes";
import { Icon, Steps } from "./Identity";

const groups = [
  {
    name: ["Brand", "العلامة"],
    items: [
      [0, "blue"],
      [1, "red"],
      [6, "sun"],
    ],
  },
  {
    name: ["Marketing", "التسويق"],
    items: [
      [2, "leaf"],
      [3, "blue"],
      [8, "red"],
    ],
  },
  {
    name: ["Technology", "التقنية"],
    items: [
      [4, "sun"],
      [5, "leaf"],
      [7, "blue"],
    ],
  },
];
const posters = groups.flatMap((group) => group.items);
const repeat = (n, render) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{render(i)}</g>);

// The illustrations are vectors. Only their individual parts move, never the copy.
function artwork(i) {
  switch (i) {
    case 0:
      return repeat(8, (n) => (
        <circle
          cx={120 + 6 * n}
          cy={120 - 5 * n}
          r={105 - 11 * n}
          fill="none"
          stroke="currentColor"
          strokeWidth="5.6"
        />
      ));
    case 1:
      return repeat(14, (n) => (
        <path
          transform={"rotate(" + (360 * n) / 14 + " 120 120)"}
          d="M119 94Q84 47 108 15L129 9Q105 52 126 95Z"
        />
      ));
    case 6:
      return repeat(3, (n) => (
        <path
          d="M28 52Q28 40 39 47L144 113Q154 120 144 127L39 193Q28 200 28 188V156L85 120 28 84Z"
          transform={"translate(" + n * 40 + " 0)"}
        />
      ));
    case 2:
      return repeat(5, (n) => (
        <path
          transform={"translate(" + n * 42 + " 0)"}
          d={"M20 212V" + (156 - n * 33) + "l32 -15V197Z"}
        />
      ));
    case 3:
      return repeat(5, (n) => (
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          d="M120 32a88 74 0 0 0 -62 127l-10 45 63-25a88 74 0 1 0 9-147Z"
          transform={
            "translate(120 110) scale(" +
            (1 - 0.18 * n) +
            ") translate(-120 -110)"
          }
        />
      ));
    case 8:
      return repeat(6, (n) => (
        <ellipse
          cx={30 + n * 35}
          cy="120"
          rx={6 + n * 4}
          ry={23 + n * 15}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
      ));
    case 4:
      return repeat(3, (n) => (
        <path
          transform={"translate(0 " + n * 53 + ")"}
          d="M13 68 120 17 227 68 120 118Z"
        />
      ));
    case 5:
      return (
        <>
          <path d="M145 145 215 215" stroke="currentColor" strokeWidth="29" />
          {repeat(5, (n) => (
            <circle
              cx="99"
              cy="99"
              r={82 - n * 17}
              fill="none"
              stroke="currentColor"
              strokeWidth="9"
            />
          ))}
        </>
      );
    case 7:
      return repeat(12, (n) => (
        <ellipse
          cx="120"
          cy="120"
          rx="39"
          ry="104"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.3"
          transform={"rotate(" + 15 * n + " 120 120)"}
        />
      ));
  }
}

export function Motif({ index }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="currentColor"
      className={"motif motif-" + index}
      aria-hidden="true"
    >
      <g className="shape">{artwork(index)}</g>
    </svg>
  );
}

export default function Services({ t, ar, standalone, url }) {
  const rail = useRef(null);
  const [first, setFirst] = useState(0);
  const group = Math.floor(first / 3);
  const title = t("Our services", "خدماتنا");

  useEffect(() => {
    const list = rail.current;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.2) {
            entry.target.classList.add("in-view");
          } else if (!entry.isIntersecting) {
            entry.target.classList.remove("in-view");
          }
        }
      },
      { threshold: [0, 0.2] },
    );
    for (const card of list.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  // Snap by chapter on wide screens, by individual service on phones.
  // Read the actual slide width to keep touch, buttons and RTL scrolling in sync.
  function visibleCount() {
    return Math.round(
      rail.current.clientWidth /
        rail.current.firstElementChild.getBoundingClientRect().width,
    );
  }
  function show(index) {
    const list = rail.current;
    const count = visibleCount();
    const start =
      index < 0
        ? posters.length - count
        : index >= posters.length
          ? 0
          : Math.floor(index / count) * count;
    const step = list.firstElementChild.getBoundingClientRect().width;
    list.scrollTo({ left: (ar ? -1 : 1) * start * step });
  }
  function track() {
    const list = rail.current;
    const count = visibleCount();
    const step = list.firstElementChild.getBoundingClientRect().width;
    setFirst(
      Math.min(
        posters.length - count,
        count * Math.round(Math.abs(list.scrollLeft) / (step * count)),
      ),
    );
  }
  function key(e) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const cards = Array.from(rail.current.children);
    const delta = (e.key === "ArrowRight" ? 1 : -1) * (ar ? -1 : 1);
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? cards.length - 1
          : (cards.indexOf(e.target) + cards.length + delta) % cards.length;
    cards[next].focus({ preventScroll: true });
    show(next);
  }
  return (
    <section id="services" aria-label={title}>
      <small>02 / {t("Expertise", "خبراتنا")}</small>
      <div className="service-tools">
        {standalone ? (
          <h1>
            {title}
            <em>.</em>
          </h1>
        ) : (
          <h2>
            {title}
            <em>.</em>
          </h2>
        )}
        <div
          className="chapters"
          role="group"
          aria-label={t("Service groups", "مجموعات الخدمات")}
        >
          {groups.map(({ name }, i) => (
            <button
              key={i}
              aria-pressed={i === group}
              aria-controls="rail"
              onClick={() => show(i * 3)}
            >
              {t(...name)}
            </button>
          ))}
        </div>
        <Steps
          prev={t("Previous services", "الخدمات السابقة")}
          next={t("Next services", "الخدمات التالية")}
          move={(dir) => show(first + dir * visibleCount())}
        />
      </div>
      <div id="rail" ref={rail} onScroll={track} onKeyDown={key}>
        {posters.map(([id, color], i) => {
          const [en, arabic, description, translation] = services[id];
          return (
            <a
              key={id}
              href={url(servicePaths[id])}
              className={"poster " + color}
              onFocus={(e) => {
                if (e.target.matches(":focus-visible")) show(i);
              }}
            >
              <div className="corner">
                <span dir="ltr">0{i + 1}</span>
                <Icon direction="up" />
              </div>
              <Motif index={id} />
              <div className="poster-text">
                <h3>{t(en, arabic)}</h3>
                <p>{t(description, translation)}</p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
