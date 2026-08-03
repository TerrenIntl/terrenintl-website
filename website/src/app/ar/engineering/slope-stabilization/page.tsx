import type { Metadata } from "next";
import Link from "next/link";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";
import SlopeHeroField from "@/components/SlopeHeroField";
import ScrollReveals from "@/components/ScrollReveals";

const pageTitle = "تثبيت المنحدرات";
const pageDescription =
  "تدعم تيرين مشاريع تثبيت المنحدرات بمراجعة التضاريس، وتقييم المنحدرات المقطوعة، ومراجعة مخاطر التآكل، وصرف المنحدرات، والمنشآت الاستنادية، والتنسيق الهندسي.";
const pageUrlAr = "https://terrenintl.com/ar/engineering/slope-stabilization/";
const pageUrlEn = "https://terrenintl.com/engineering/slope-stabilization/";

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
  "دعم تقييم المنحدرات المقطوعة",
  "مراجعة مخاطر سقوط الصخور",
  "مراجعة المناطق المعرضة للتآكل",
  "مراجعة صرف المنحدرات",
  "دعم الجدران الاستنادية",
  "دعم جدران الجابيون",
  "تنسيق دعم مسامير التربة / المثبتات",
  "مراجعة مناطق الخرسانة المرشوشة",
  "دعم تثبيت منحدرات جوانب الطرق",
];

const methods = [
  {
    title: "مراجعة التضاريس والمنحدرات",
    text:
      "تتم مراجعة هندسة المنحدر، وعدم الاستقرار الظاهر، وظروف الصرف، وعلامات التآكل، ومحددات الموقع لفهم نقاط الخطر العملية.",
  },
  {
    title: "دعم خيارات التثبيت",
    text:
      "قد تشمل اتجاهات التدخل المناسبة الجدران الاستنادية، والجابيونات، والمثبتات، ومسامير التربة، والخرسانة المرشوشة، وتحسين الصرف، أو حماية السطح.",
  },
  {
    title: "تنسيق الوصول والإنشاء",
    text:
      "يمكن إعداد معلومات الدعم للطرق، والجسور الترابية، والمنحدرات المقطوعة، وممرات الوصول حيث يؤثر أداء المنحدر على سلامة المشروع.",
  },
  {
    title: "مدخلات الصيانة والرصد",
    text:
      "عند الحاجة، يمكن تلخيص نقاط الفحص واعتبارات الصيانة لأداء المنحدر طويل المدى وإدارة الموقع.",
  },

];

const deliverables = [
  "ملخصات مراجعة حالة المنحدرات",
  "مدخلات الوعي بمخاطر التضاريس",
  "ملاحظات التآكل والصرف",
  "معلومات دعم خيارات التثبيت",
  "مدخلات تنسيق المنشآت الاستنادية وحماية المنحدرات",
  "ملاحظات دعم جوانب الطرق والجسور الترابية",
  "دعم توصيات الفحص والصيانة",
  "توثيق واضح لقرارات المرحلة الهندسية التالية",
];

const applications = [
  "ممرات الطرق",
  "المنحدرات المقطوعة",
  "الجسور الترابية",
  "تضاريس صناعية",
  "أعمال البنية التحتية",
  "مناطق وصول التطوير",
  "تضاريس صخرية",
  "مواقع حساسة للمنحدرات",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "تثبيت المنحدرات",
  "description": "مراجعة التضاريس، وتقييم المنحدرات المقطوعة، ومراجعة مخاطر التآكل، وصرف المنحدرات، والمنشآت الاستنادية.",
  "url": "https://terrenintl.com/ar/engineering/slope-stabilization/",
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
              src="/images/service-slope-stabilization.jpg"
              alt="تثبيت المنحدرات"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,168,79,0.18),transparent_38%)]" />
            <SlopeHeroField />
            <div className="slope-reveal-band slope-reveal-band-1" aria-hidden="true" />
            <div className="slope-reveal-band slope-reveal-band-2" aria-hidden="true" />
            <div className="slope-reveal-band slope-reveal-band-3" aria-hidden="true" />
            <div className="slope-reveal-band slope-reveal-band-4" aria-hidden="true" />
          </div>

          <div className="container-shell relative flex min-h-[82vh] flex-col justify-center py-24">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 topo-fade-up">
                <span className="font-mono text-sm font-bold text-[#d7a84f]">05</span>
                <span className="h-px w-8 bg-[#d7a84f]/50" />
                <p className="gold-label !mt-0">خدمات الهندسة والمسح</p>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em] topo-fade-up" style={{ animationDelay: "80ms" }}>
                تثبيت المنحدرات
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76 topo-fade-up" style={{ animationDelay: "160ms" }}>
                منحدر يبدو مستقرًا اليوم قد يتحول إلى مشكلة سلامة ووصول عند أول هطول أمطار غزيرة. تراجع تيرين حالة التضاريس قبل أن تتحول إلى مشكلتك، لا بعدها.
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
                رصد عدم الاستقرار قبل أن يتحول إلى انهيار.
              </h2>

              <p className="section-copy mt-6 text-white/70 gsap-heading-sub">
                تحمل المنحدرات المقطوعة والجسور الترابية والتضاريس المحاذية للطرق مستوى من الخطر يسهل التقليل من شأنه حتى تتحرك الأرض فعليًا. تراجع تيرين علامات التآكل وسلوك الصرف وهندسة المنحدر ميدانيًا، ثم تعمل على خيارات تثبيت عملية — منشآت استنادية، وتحسينات الصرف، وحماية السطح — بحيث لا تُفاجأ مشاريع الطرق والبنية التحتية بأرض تتحرك بعد بدء الإنشاء فعليًا. يشمل هذا العمل مشاريع الطرق والبنية التحتية في الرياض وجدة وممرات الجبيل والدمام الصناعية في المنطقة الشرقية.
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
              من مراجعة المنحدرات إلى دعم تخطيط التثبيت.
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
              النطاق الفني لتثبيت المنحدرات.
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
              توثيق عملي للأعمال الحساسة للمنحدرات.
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
