import type { Metadata } from "next";
import Link from "next/link";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";
import TopoHeroField from "@/components/TopoHeroField";
import ScrollReveals from "@/components/ScrollReveals";

const pageTitle = "المسح الطبوغرافي";
const pageDescription =
  "تدعم تيرين أعمال المسح الطبوغرافي بما في ذلك المسح بالطائرات المسيّرة، ونقاط التحكم GNSS، وسير عمل RTK وPPK، وخطوط الكنتور، والصور الجوية المقومة، ومخرجات التضاريس الجاهزة هندسياً بصيغ CAD وGIS.";
const pageUrlAr = "https://terrenintl.com/ar/engineering/topographic-survey/";
const pageUrlEn = "https://terrenintl.com/engineering/topographic-survey/";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: pageUrlAr,
    languages: {
      en: pageUrlEn,
      ar: pageUrlAr,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrlAr,
    siteName: "Terren",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

const capabilities = [
  "دعم المسح والتصوير الجوي بالطائرات المسيّرة",
  "تنسيق نقاط التحكم GNSS",
  "سير عمل مسح RTK / PPK",
  "إنشاء نقاط التحكم الأرضية",
  "إعداد خطوط الكنتور ونماذج DTM وDSM",
  "الصور الفسيفسائية المقومة وتصور التضاريس",
  "مخرجات جاهزة بصيغ CAD وGIS",
  "دعم مسح مسارات وممرات الطرق",
  "رسم خرائط ملامح الموقع ومعلومات المستويات",
];

const methods = [
  {
    title: "إعداد التحكم والموقع",
    text:
      "يتم إنشاء نقاط تحكم المسح لدعم تحديد المواقع الموثوق، ومرجعية المستويات، والتوافق مع متطلبات إحداثيات المشروع.",
  },
  {
    title: "التقاط البيانات بالطائرات المسيّرة والأرض",
    text:
      "يمكن تنسيق التصوير الجوي بالطائرات المسيّرة وأساليب المسح الأرضي حسب التضاريس، وإمكانية الوصول، وحجم المشروع، ومتطلبات الدقة.",
  },
  {
    title: "معالجة بيانات التضاريس",
    text:
      "تتم معالجة البيانات الملتقطة إلى معلومات تضاريس قابلة للاستخدام مثل خطوط الكنتور، والصور الجوية المقومة، ونماذج التضاريس الرقمية، ومخرجات ملامح الموقع.",
  },
  {
    title: "إعداد المخرجات الهندسية",
    text:
      "يتم إعداد المخرجات بصيغ مناسبة للمهندسين، والاستشاريين، والمقاولين، وفرق المشاريع العاملة على التصميم أو الإنشاء.",
  },

];

const deliverables = [
  "مخططات مسح طبوغرافي مع معلومات المستويات",
  "خرائط كنتورية للتخطيط والتصميم الأولي",
  "مخرجات صور فسيفسائية / جوية مقومة لمراجعة الموقع",
  "دعم نماذج التضاريس الرقمية ونماذج السطح الرقمية",
  "ملفات جاهزة بصيغة CAD مثل DWG / DXF عند الحاجة",
  "مخرجات جاهزة بصيغة GIS مثل SHP / GeoTIFF عند الحاجة",
  "معلومات مسح لتخطيط الطرق والوصول والممرات",
  "بيانات تضاريس لدعم تجهيز الموقع ومراجعة الكميات",
];

const applications = [
  "مواقع صناعية",
  "ممرات البنية التحتية",
  "مشاريع الطرق",
  "قطع أراضي التطوير",
  "تضاريس نائية",
  "مناطق توسعة المصانع",
  "مشاريع الطاقة",
  "تخطيط الإنشاء",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "المسح الطبوغرافي",
  "description": "المسح بالطائرات المسيّرة، ونقاط التحكم GNSS، وسير عمل RTK وPPK، وخطوط الكنتور، والصور الجوية المقومة، ومخرجات التضاريس الجاهزة هندسياً.",
  "url": "https://terrenintl.com/ar/engineering/topographic-survey/",
  "provider": {
    "@type": "Organization",
    "name": "Terren",
    "url": "https://terrenintl.com"
  },
  "areaServed": "SA"
};

export default function PageAr() {
  return (
    <div className="lang-ar" dir="rtl" lang="ar">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <SiteHeaderAr />

      <main className="bg-[#050505] text-white">
        <ScrollReveals />
        {/* HERO */}
        <section className="relative isolate min-h-[82vh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/service-topographic-survey.jpg"
              alt="المسح الطبوغرافي"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,168,79,0.18),transparent_38%)]" />
            <TopoHeroField />
            <div className="topo-reveal-band topo-reveal-band-1" aria-hidden="true" />
            <div className="topo-reveal-band topo-reveal-band-2" aria-hidden="true" />
            <div className="topo-reveal-band topo-reveal-band-3" aria-hidden="true" />
            <div className="topo-reveal-band topo-reveal-band-4" aria-hidden="true" />
            <div className="topo-reveal-band topo-reveal-band-5" aria-hidden="true" />
          </div>

          <div className="container-shell relative flex min-h-[82vh] flex-col justify-center py-24">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 topo-fade-up">
                <span className="font-mono text-sm font-bold text-[#d7a84f]">01</span>
                <span className="h-px w-8 bg-[#d7a84f]/50" />
                <p className="gold-label !mt-0">خدمات الهندسة والمسح</p>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em] topo-fade-up" style={{ animationDelay: "80ms" }}>
                المسح الطبوغرافي
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76 topo-fade-up" style={{ animationDelay: "160ms" }}>
                كل قرار تصميم يبدأ بمعرفة الأرض التي تُبنى عليها. يحوّل عمل تيرين في المسح الطبوغرافي التضاريس الخام إلى مستويات وخطوط كنتور وبيانات موقع يمكن لمهندسيك التصميم بناءً عليها فعليًا.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row topo-fade-up" style={{ animationDelay: "240ms" }}>
                <Link href="/ar/engineering/#survey" className="cta-btn cta-gold">
                  العودة إلى الهندسة
                </Link>

                <Link href="/ar/#contact" className="cta-btn cta-outline">
                  طلب الدعم
                </Link>
              </div>
            </div>

            <div className="topo-scroll-indicator" aria-hidden="true">
              <span className="topo-scroll-line" />
              <span className="text-xs font-black uppercase tracking-[0.24em] text-white/50">استكشف</span>
            </div>
          </div>
        </section>

        {/* OVERVIEW */}
        <section className="dark-section py-24">
          <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div className="gsap-heading-group">
              <div className="technical-editorial-header">
                <span className="technical-editorial-num">01</span>
                <p className="gold-label !mt-0 gsap-heading-eyebrow">نظرة عامة</p>
              </div>
              <div className="technical-editorial-rule" />

              <h2 className="mt-5 text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] gsap-heading-title">
                اعرف الأرض قبل أن تبني عليها.
              </h2>

              <p className="section-copy mt-6 text-white/70 gsap-heading-sub">
                قبل صب أساس أو محاذاة طريق، لا بد من الإجابة على أسئلة أساسية: كيف تقع هذه الأرض فعليًا؟ أين نقاط الوصول والعوائق والتغيرات في الارتفاع التي ستحدد شكل البناء؟ يلتقط فريق المسح في تيرين هذه الصورة ميدانيًا ويحوّلها إلى بيانات يمكن لمشاريع البنية التحتية والصناعة والتطوير الاعتماد عليها — دقيقة، محدثة، وجاهزة للمرحلة التالية من التصميم. يغطي عملنا في المسح الطبوغرافي مواقع في الرياض وجدة والدمام والمناطق الصناعية في الجبيل، إضافة إلى مواقع مشاريع نائية وإقليمية في جميع أنحاء المملكة العربية السعودية.
              </p>
            </div>

            <div className="dark-card soft-card p-7 gsap-reveal-left">
              <p className="gold-label">التطبيقات</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {applications.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/78"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECHNICAL METHOD */}
        <section className="bg-[#0d0d0d] py-24">
          <div className="container-shell gsap-heading-group">
            <div className="technical-editorial-header">
              <span className="technical-editorial-num">02</span>
              <p className="gold-label !mt-0 gsap-heading-eyebrow">المنهجية الفنية</p>
            </div>
            <div className="technical-editorial-rule" />

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] gsap-heading-title">
              من التقاط بيانات الموقع إلى مخرجات مسح جاهزة هندسياً.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 gsap-reveal-stagger">
              {methods.map((item) => (
                <div key={item.title} className="dark-card soft-card p-7">
                  <h3 className="text-xl font-bold leading-[1.2]">
                    {item.title}
                  </h3>
                  <p className="mt-4 leading-7 text-white/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE COVER */}
        <section className="dark-section py-24">
          <div className="container-shell gsap-heading-group">
            <div className="technical-editorial-header">
              <span className="technical-editorial-num">03</span>
              <p className="gold-label !mt-0 gsap-heading-eyebrow">ما نغطيه</p>
            </div>
            <div className="technical-editorial-rule" />

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] gsap-heading-title">
              النطاق الفني لأعمال المسح الطبوغرافي.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 gsap-reveal-stagger">
              {capabilities.map((item) => (
                <div key={item} className="dark-card soft-card p-6">
                  <h3 className="text-lg font-bold leading-[1.2]">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DELIVERABLES */}
        <section className="bg-[#0d0d0d] py-24">
          <div className="container-shell gsap-heading-group">
            <div className="technical-editorial-header">
              <span className="technical-editorial-num">04</span>
              <p className="gold-label !mt-0 gsap-heading-eyebrow">المخرجات</p>
            </div>
            <div className="technical-editorial-rule" />

            <h2 className="mt-5 max-w-3xl text-[clamp(1.45rem,2.25vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.025em] gsap-heading-title">
              مخرجات منظمة تدعم قرارات المشروع.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2 gsap-reveal-stagger">
              {deliverables.map((item) => (
                <div
                  key={item}
                  className="rounded-[26px] border border-white/10 bg-white/[0.04] p-6"
                >
                  <p className="text-white/76">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooterAr />
    </div>
  );
}
