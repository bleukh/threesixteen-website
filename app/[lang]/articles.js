import pilot from "./pilot.json";
import { pages } from "./routes";

// One entry per editorial topic. Keep both language versions together.
// Omit published until the release date is known. Only a private review build may include drafts.
const entries = [
  {
    slug: "brand-refresh",
    service: "services/branding",
    category: ["Brand strategy", "استراتيجية العلامة"],
    title: ["When does a brand need a refresh?", "متى تحتاج الهوية إلى تحديث؟"],
    intro: [
      "Before changing the logo, compare your homepage, latest proposal and most recent campaign. Would a new customer recognise the same promise in all three?",
      "قبل تغيير الشعار، قارن الصفحة الرئيسية بآخر عرض تجاري وآخر حملة. هل يفهم العميل الجديد الوعد نفسه من المواد الثلاث؟",
    ],
    sections: [
      [
        ["Start with the offer", "ابدأ بالعرض"],
        [
          "Write down what each piece asks someone to do. A hotel promoting quiet retreats on its website and large events in its sales deck may need separate messages for two audiences. Changing the typeface will leave that question unresolved.",
          "دوّن ما تطلبه كلّ مادة من القارئ. قد يحتاج فندق يروّج للهدوء على موقعه وللملتقيات الكبيرة في عرضه التجاري إلى رسالتين لجمهورين مختلفين. تغيير الخط وحده لن يحلّ المشكلة.",
        ],
      ],
      [
        ["Test the smallest change", "اختبر أبسط تغيير"],
        [
          "Rewrite one landing page around a single audience. Ask five prospective buyers what the business offers and who it serves. If the answers agree but the visual identity still suggests a different level of service, you have a concrete brief for a design refresh.",
          "أعد كتابة صفحة واحدة لجمهور محدّد. اسأل خمسة عملاء محتملين عمّا تقدّمه الشركة ولمن. إذا اتّفقوا في إجاباتهم لكن الهوية البصرية توحي بمستوى خدمة مختلف، أصبح لديك هدف واضح لتحديث التصميم.",
        ],
      ],
    ],
  },
  {
    slug: "arabic-first-design",
    service: "services/web-development",
    category: ["Digital design", "التصميم الرقمي"],
    title: ["Designing for Arabic first", "تصميم يبدأ بالعربية"],
    intro: [
      "Start with a real Arabic headline and a real action. Test the smallest phone layout before signing off on the desktop design.",
      "ابدأ بعنوان عربي حقيقي وخطوة واضحة للمستخدم. اختبر التصميم على أصغر شاشة هاتف قبل اعتماد نسخة الحاسوب.",
    ],
    sections: [
      [
        ["Design the line breaks", "اضبط توزيع السطور"],
        [
          "Try the booking button with both “Book a visit” and “احجز موعداً للزيارة”. Give the Arabic label enough height for marks above and below the letters. Check the result at twice the normal text size.",
          "جرّب زر الحجز بعبارتَي «احجز موعداً للزيارة» و«Book a visit». اترك مساحة كافية للحركات والنقاط فوق الحروف وتحتها. ثم ضاعف حجم النص واختبره مجدداً.",
        ],
      ],
      [
        ["Test mixed directions", "اختبر اتجاه النص المختلط"],
        [
          "Walk through a booking with a Saudi phone number, a Latin email address and an Arabic name. Copy the details from the confirmation screen into a message. The number and punctuation should survive the trip intact.",
          "أتمم حجزاً باستخدام رقم سعودي وبريد إلكتروني لاتيني واسم عربي. انسخ البيانات من شاشة التأكيد إلى رسالة وتحقّق من ترتيب الأرقام وعلامات الترقيم.",
        ],
      ],
    ],
  },
  {
    slug: "first-automation",
    service: "ai",
    category: ["AI & automation", "الذكاء الاصطناعي والأتمتة"],
    title: ["Where should automation start?", "من أين تبدأ الأتمتة؟"],
    intro: [
      "Choose a repetitive task where a person can check the result quickly. Sorting incoming enquiries is a useful first test.",
      "اختر مهمّة متكرّرة يسهل على شخص مراجعة نتيجتها. فرز الاستفسارات الواردة يصلح كتجربة أولى.",
    ],
    sections: [
      [
        ["Measure a normal week", "قِس أسبوع عمل عادياً"],
        [
          "Count enquiries and record how long it takes to assign each to a team. Keep a separate count of requests that change hands twice. Those are the examples your trial needs to include.",
          "احسب عدد الاستفسارات والوقت اللازم لإحالة كلّ منها إلى الفريق المناسب. سجّل الطلبات التي انتقلت مرتين بين الفرق وأدرجها في التجربة.",
        ],
      ],
      [
        ["Run a supervised trial", "جرّب تحت إشراف الفريق"],
        [
          "Use anonymised examples in Arabic and English. Let the tool suggest a destination while a person makes the decision. Include review and correction time when comparing the two workflows. Keep ambiguous cases with a human reviewer.",
          "استخدم أمثلة عربية وإنجليزية بعد حذف البيانات الشخصية. دع الأداة تقترح الفريق المختص واترك القرار للموظّف. احتسب وقت المراجعة والتصحيح عند المقارنة واترك الحالات الملتبسة للمراجعة البشرية.",
        ],
      ],
    ],
  },
];
const review = process.env.INSIGHTS_REVIEW === "1";
export const posts = [...pilot, ...entries]
  .filter((post) => review || !post.draft)
  .map((post) => {
    if (!pages[post.service]) throw Error("Unknown service for " + post.slug);
    return { ...post, category: post.category ?? pages[post.service] };
  })
  .sort((a, b) => (b.published || "").localeCompare(a.published || ""));
export const perPage = 9;
export const archivePath = (n) => (n === 1 ? "insights" : "insights/page/" + n);
export const articlePath = (post) => "insights/" + post.slug;
export const articleMap = new Map(
  posts.map((post) => [articlePath(post), post]),
);
if (articleMap.size !== posts.length) throw Error("Duplicate Insights slug");
export const pageCount = Math.ceil(posts.length / perPage);
export const insightPaths = [
  ...articleMap.keys(),
  ...Array.from({ length: Math.max(0, pageCount - 1) }, (_, i) =>
    archivePath(i + 2),
  ),
];
export function titleFor(path, lang) {
  const i = Number(lang === "ar");
  return (
    articleMap.get(path)?.title[i] ||
    ["Insights", "مقالات"][i] +
      (path === "insights" ? "" : " · " + path.split("/").at(-1))
  );
}
