export const pages = {
  about: ["About", "من نحن"],
  services: ["Services", "خدماتنا"],
  ai: ["AI Solutions", "حلول الذكاء الاصطناعي"],
  work: ["Work", "أعمالنا"],
  insights: ["Insights", "مقالات"],
  contact: ["Contact", "تواصل معنا"],
  "start-a-project": ["Start a Project", "ابدأ مشروعك"],
  industries: ["Industries", "القطاعات"],
  markets: ["Markets", "الأسواق"],
  locations: ["Locations", "مواقعنا"],
  privacy: ["Privacy", "الخصوصية"],
  terms: ["Terms of use", "شروط الاستخدام"],
  cookies: ["Cookies", "ملفات تعريف الارتباط"],
};
export const servicePaths = [
  "strategy",
  "branding",
  "digital-marketing",
  "social-media",
  "web-development",
  "seo",
  "production",
  "ai",
  "advertising",
].map((s) => (s === "ai" ? s : "services/" + s));
export const services = [
  [
    "Strategy & consulting",
    "الاستراتيجية والاستشارات",
    "Market research, positioning and launch plans",
    "أبحاث السوق والتموضع وخطط الإطلاق",
  ],
  [
    "Branding & design",
    "الهوية والتصميم",
    "Naming, visual identity and packaging",
    "التسمية والهوية البصرية وتصميم العبوات",
  ],
  [
    "Digital marketing",
    "التسويق الرقمي",
    "Paid campaigns, media buying and analytics",
    "الحملات المدفوعة وشراء المساحات الإعلانية والتحليلات",
  ],
  [
    "Social media",
    "التواصل الاجتماعي",
    "Content planning and community management",
    "تخطيط المحتوى وإدارة المجتمعات",
  ],
  [
    "Web & technology",
    "المواقع والتقنية",
    "Digital experiences, e-commerce and apps",
    "تجارب رقمية ومتاجر إلكترونية وتطبيقات",
  ],
  [
    "SEO & AI search",
    "تحسين الظهور في محركات البحث",
    "Technical audits and multilingual content strategy",
    "تدقيق تقني واستراتيجية محتوى متعددة اللغات",
  ],
  [
    "Creative production",
    "الإنتاج الإبداعي",
    "Photography, film and motion design",
    "التصوير والأفلام والرسوم المتحركة",
  ],
  [
    "AI & automation",
    "الذكاء الاصطناعي والأتمتة",
    "Custom AI assistants, workflow automation and training",
    "مساعدون أذكياء وأتمتة العمليات والتدريب",
  ],
  [
    "Advertising & PR",
    "الإعلان والعلاقات العامة",
    "Campaigns, events and brand activations",
    "حملات وفعاليات وتجارب للعلامات التجارية",
  ],
];

servicePaths.forEach((slug, i) => {
  if (slug !== "ai") pages[slug] = services[i].slice(0, 2);
});
