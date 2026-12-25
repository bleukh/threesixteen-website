import { useRef, useState } from "react";
import { Icon, Steps, useEntrance } from "./Identity";

// Each strip reveals the same photograph at a different vertical offset.
function Slices({ project }) {
  const pitch = 149;
  return (
    <svg
      className="slices"
      key={project}
      viewBox="0 -6 580 664"
      aria-hidden="true"
    >
      <defs>
        <image id="triptych" width="1536" height="1024" href="/work.webp" />
        <path
          id="slice"
          d="M26 327V282Q26 230 79 205L508 8Q556 -13 556 29V72Q556 123 504 147L68 346Q26 365 26 327Z"
        />
        <clipPath id="window">
          <use href="#slice" />
        </clipPath>
      </defs>
      {["blue", "sun", "leaf"].map((color, index) => (
        <g key={color} transform={"translate(0 " + pitch * index + ")"}>
          <g className="strip">
            <use href="#slice" x="-14" y="6" fill={"var(--" + color + ")"} />
            <use
              href="#slice"
              x="14"
              y="-2"
              fill={index ? "var(--" + color + ")" : "var(--red)"}
            />
            <g clipPath="url(#window)">
              <use
                href="#triptych"
                transform={
                  "translate(" +
                  [24, -508, -1040][project] +
                  " " +
                  ([-35, -155, -79][project] - pitch * index) +
                  ") scale(1.04)"
                }
              />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function Portfolio({ t, ar, standalone }) {
  const [project, setProject] = useState(0);
  const modal = useRef(null);
  const picture = useEntrance();
  const move = (n) => setProject((i) => (i + 3 + n) % 3);
  const number = "P" + (project + 1);
  const steps = (
    <Steps
      prev={t("Previous project", "المشروع السابق")}
      next={t("Next project", "المشروع التالي")}
      move={move}
    />
  );
  const colors = ["blue", "red", "sun"];
  return (
    <section
      id="work"
      className="cut-layout"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move((e.key === "ArrowRight" ? 1 : -1) * (ar ? -1 : 1));
        }
      }}
    >
      <div className="work-copy">
        <small>03 / {t("Portfolio", "معرض الأعمال")}</small>
        {standalone ? (
          <h1>{t("Selected work.", "أعمال مختارة.")}</h1>
        ) : (
          <h2>
            {t("Selected", "أعمال")} <br />
            {t("work", "مختارة")}
            <em>.</em>
          </h2>
        )}
        <p>{t("Portfolio placeholders", "صور مؤقتة للمشاريع")}</p>
        <div className="work-select">
          <div className="numbers" dir="ltr">
            {colors.map((color, i) => (
              <button
                key={color}
                className={color}
                aria-pressed={i === project}
                onClick={() => setProject(i)}
              >
                P{i + 1}
              </button>
            ))}
          </div>
          {steps}
        </div>
      </div>
      <button
        ref={picture}
        className="picture"
        onClick={() => modal.current.showModal()}
        aria-label={t("Enlarge project ", "تكبير المشروع ") + number}
      >
        <Slices project={project} />
      </button>
      <dialog
        aria-label={t("Portfolio", "معرض الأعمال")}
        ref={modal}
        onClick={(e) => {
          if (e.target === modal.current) e.currentTarget.close();
        }}
      >
        <div className={"photo p" + (project + 1)} />
        <button
          className="close"
          aria-label={t("Close", "إغلاق")}
          onClick={() => modal.current.close()}
        >
          <Icon name="close" />
        </button>
        <div className="legend">
          <strong dir="ltr" aria-live="polite">
            {number}
          </strong>
          {t("Portfolio placeholder", "صورة مؤقتة")}
          {steps}
        </div>
      </dialog>
    </section>
  );
}
