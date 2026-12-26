import { useEffect, useState, useRef } from "react";
import { Icon, Steps } from "./Identity";
import "./signature.css";

export default function Signature({ ar, t, url }) {
  const section = useRef(null),
    touch = useRef(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [manual, setManual] = useState(false);
  const name = t(
    ["Eyewear", "Footwear", "Beauty"],
    ["نظارات", "أحذية", "جمال"],
  )[index];
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.5),
      { threshold: 0.5 },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (
      !visible ||
      manual ||
      open ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = setTimeout(() => setOpen(true), 2000);
    return () => clearTimeout(timer);
  }, [visible, index, manual, open]);
  function move(delta) {
    setManual(false);
    setOpen(false);
    setIndex((i) => (i + 3 + delta) % 3);
  }
  return (
    <section
      id="work"
      ref={section}
      className={"signature" + (open ? " revealed" : "")}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move((e.key === "ArrowRight" ? 1 : -1) * (ar ? -1 : 1));
        }
      }}
      onTouchStart={(e) => {
        touch.current = e.touches[0];
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = touch.current.clientX - e.changedTouches[0].clientX;
        if (
          Math.abs(dx) >
          Math.max(
            52,
            Math.abs(touch.current.clientY - e.changedTouches[0].clientY),
          )
        )
          move(Math.sign(dx) * (ar ? -1 : 1));
        touch.current = null;
      }}
    >
      <button
        className="art"
        aria-expanded={open}
        aria-label={
          open
            ? t("Show three cuts", "عرض الشرائح")
            : t("Reveal photo", "إظهار الصورة")
        }
        onClick={() => {
          setManual(true);
          setOpen(!open);
        }}
      >
        <span
          key={index}
          className={"mask p" + (index + 1) + (visible ? " ready" : "")}
        >
          {[0, 1, 2].map((n) => (
            <span key={n} className="band">
              <span />
            </span>
          ))}
        </span>
      </button>
      <small>03 / {t("Portfolio", "معرض الأعمال")}</small>
      <h2>
        {t("Selected", "أعمال")} <br />
        {t("work", "مختارة")}
        <em>.</em>
      </h2>
      <div className="tag" aria-live="polite">
        <b dir="ltr">P{index + 1}</b>
        {name}
      </div>
      <div className="browse">
        <a href={url("work")}>
          {t("View all work", "كلّ الأعمال")} <Icon direction="up" />
        </a>
        <Steps
          prev={t("Previous project", "المشروع السابق")}
          next={t("Next project", "المشروع التالي")}
          move={move}
        />
      </div>
    </section>
  );
}
