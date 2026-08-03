import type { Metadata } from "next";
import Link from "next/link";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";
import HydroHeroField from "@/components/HydroHeroField";
import ScrollReveals from "@/components/ScrollReveals";

const pageTitle = "دراسات الهيدرولوجيا ومخاطر الفيضانات";
const pageDescription =
  "تقدم تيرين دعماً في الهيدرولوجيا ومخاطر الفيضانات يشمل مراجعة الأحواض المائية، وفهم الجريان السطحي، وتخطيط الصرف، ومراجعة التعرض للفيضانات، وتقارير مخاطر الموقع.";
const pageUrlAr = "https://terrenintl.com/ar/engineering/hydrological-flood-risk-studies/";
const pageUrlEn = "https://terrenintl.com/engineering/hydrological-flood-risk-studies/";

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
  "دعم تحديد حدود الأحواض المائية",
  "تحديد مسارات جريان الأودية",
  "مدخلات مراجعة شدة الأمطار",
  "فهم ذروة التدفق والجريان السطحي",
  "مراجعة التعرض للفيضانات لتخطيط الموقع",
  "دعم رسم خرائط عمق ومدى الفيضانات",
  "تقييم مسارات الصرف",
  "مدخلات مراجعة العبّارات والمعابر",
  "دعم توصيات الحماية من الفيضانات",
];

const methods = [
  {
    title: "مراجعة الأحواض المائية والجريان",
    text:
      "تتم مراجعة الأحواض المائية العلوية، ومسارات الأودية، والنقاط المنخفضة، واتجاهات الصرف لفهم كيفية تحرك المياه عبر موقع المشروع أو حوله.",
  },
  {
    title: "فهم الأمطار والجريان السطحي",
    text:
      "يتم تفسير شدة الأمطار وسلوك الجريان السطحي ونقاط تركز التدفق المحتملة لدعم الوعي بالصرف ومخاطر الفيضانات.",
  },
  {
    title: "تقييم التعرض للفيضانات",
    text:
      "تتم مراجعة المناطق الحساسة للمشروع من حيث احتمالية التعرض للفيضانات، وتجمع المياه، ومخاطر المعابر، ومحددات الصرف.",
  },
  {
    title: "مخرجات دعم التخطيط",
    text:
      "يتم تنظيم النتائج في ملاحظات وخرائط وملخصات موجهة للمشروع تساعد الاستشاريين والمقاولين والمطورين على اتخاذ قرارات مستنيرة.",
  },

];

const deliverables = [
  "ملخصات دعم الأحواض المائية ومسارات الصرف",
  "ملاحظات تفسير جريان الأودية والجريان السطحي",
  "مراجعة التعرض للفيضانات لفرق التخطيط والتصميم",
  "تحديد المناطق الحساسة للصرف",
  "مدخلات مراجعة العبّارات والمعابر ومياه الأمطار",
  "طبقات فيضانات أو صرف جاهزة بصيغة GIS عند الحاجة",
  "دعم توصيات الحماية والتخفيف من الفيضانات",
  "تقارير واضحة لدعم القرارات الفنية",
];

const applications = [
  "تضاريس متأثرة بالأودية",
  "التطوير الصناعي",
  "ممرات البنية التحتية",
  "تخطيط الطرق",
  "مواقع المصانع",
  "مناطق حساسة للصرف",
  "أراضٍ معرضة للفيضانات",
  "قطع أراضي التطوير",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "دراسات الهيدرولوجيا ومخاطر الفيضانات",
  "description": "مراجعة الأحواض المائية، وفهم الجريان السطحي، وتخطيط الصرف، ومراجعة التعرض للفيضانات، وتقارير مخاطر الموقع.",
  "url": "https://terrenintl.com/ar/engineering/hydrological-flood-risk-studies/",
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
              src="/images/service-hydrological-flood-risk.jpg"
              alt="دراسات الهيدرولوجيا ومخاطر الفيضانات"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,168,79,0.18),transparent_38%)]" />
            <HydroHeroField />
            <div className="hydro-reveal-streak hydro-reveal-streak-1" aria-hidden="true" />
            <div className="hydro-reveal-streak hydro-reveal-streak-2" aria-hidden="true" />
            <div className="hydro-reveal-streak hydro-reveal-streak-3" aria-hidden="true" />
            <div className="hydro-reveal-streak hydro-reveal-streak-4" aria-hidden="true" />
            <div className="hydro-reveal-streak hydro-reveal-streak-5" aria-hidden="true" />
          </div>

          <div className="container-shell relative flex min-h-[82vh] flex-col justify-center py-24">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 topo-fade-up">
                <span className="font-mono text-sm font-bold text-[#d7a84f]">03</span>
                <span className="h-px w-8 bg-[#d7a84f]/50" />
                <p className="gold-label !mt-0">خدمات الهندسة والمسح</p>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em] topo-fade-up" style={{ animationDelay: "80ms" }}>
                دراسات الهيدرولوجيا ومخاطر الفيضانات
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76 topo-fade-up" style={{ animationDelay: "160ms" }}>
                الماء يجد أدنى نقطة — والسؤال هو ما إذا كان تخطيط موقعك قد وجدها أولًا. تحدد تيرين كيفية تحرك المياه فعليًا عبر الموقع قبل أن تتحول إلى مشكلة صرف بعد الإنشاء.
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
                فهم مسار المياه قبل بدء الإنشاء.
              </h2>

              <p className="section-copy mt-6 text-white/70 gsap-heading-sub">
                مسارات الأودية، وتركز الجريان السطحي، والأراضي المنخفضة — في كثير من تضاريس المملكة العربية السعودية، تجاهل هذه العوامل ليس خيارًا متاحًا. يُعد خطر الفيضانات مصدر قلق تخطيطي معروف في مدن مثل جدة، حيث تؤثر سعة الصرف وسلوك الأودية مباشرة على سلامة الموقع — وهي الاعتبارات نفسها التي تطبقها تيرين على المشاريع في الرياض والدمام ومناطق أخرى معرضة للفيضانات الموسمية. نراجع الأحواض المائية وأنماط التدفق لتحديد مناطق خطر الفيضانات أو الصرف التي قد تؤثر على الموقع، ثم نحوّل ذلك إلى مدخلات عملية لتخطيط الطرق والمخططات الصناعية وممرات البنية التحتية، قبل أن تتحول إلى مفاجأة مكلفة أثناء التنفيذ.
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
              من فهم الأحواض المائية إلى دعم مخاطر الفيضانات.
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
              النطاق الفني لمراجعة الهيدرولوجيا ومخاطر الفيضانات.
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
              تقارير واضحة لقرارات الصرف والفيضانات الحساسة.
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
