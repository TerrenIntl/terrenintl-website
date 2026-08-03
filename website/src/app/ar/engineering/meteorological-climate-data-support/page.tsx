import type { Metadata } from "next";
import Link from "next/link";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";
import MeteoHeroField from "@/components/MeteoHeroField";
import ScrollReveals from "@/components/ScrollReveals";

const pageTitle = "دعم البيانات الجوية والمناخية";
const pageDescription =
  "تدعم تيرين المشاريع بمدخلات البيانات الجوية والمناخية بما في ذلك رصد الطقس، ودعم المحطات الجوية، والتفسير المناخي، والتقارير الفنية.";
const pageUrlAr = "https://terrenintl.com/ar/engineering/meteorological-climate-data-support/";
const pageUrlEn = "https://terrenintl.com/engineering/meteorological-climate-data-support/";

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
  "دعم محطات الطقس الآلية",
  "مدخلات تنسيق الصواري الجوية والمستشعرات",
  "دعم رصد سرعة واتجاه الرياح",
  "دعم بيانات درجة الحرارة والرطوبة والضغط",
  "فهم هطول الأمطار وتعرض الموقع",
  "دعم بيانات الإشعاع الشمسي عند الحاجة",
  "مدخلات تنسيق مسجلات البيانات والقياس عن بُعد",
  "تفسير الظروف المناخية للتخطيط",
  "ملخصات مناخية شهرية أو حسب مراحل المشروع",
];

const methods = [
  {
    title: "مراجعة ظروف الموقع",
    text:
      "تتم مراجعة متطلبات المشروع لفهم العوامل الجوية والمناخية التي قد تؤثر على التصميم أو الإنشاء أو الرصد أو التشغيل.",
  },
  {
    title: "تنسيق مدخلات الرصد",
    text:
      "يمكن أن يشمل الدعم توجيهاً لمتطلبات محطات الطقس، والمستشعرات، ومسجلات البيانات، والقياس عن بُعد حسب احتياجات المشروع.",
  },
  {
    title: "مراجعة والتحقق من البيانات",
    text:
      "يمكن مراجعة المعلومات المناخية المجمعة أو المتاحة من حيث الاتساق والملاءمة والفائدة لفرق المشاريع.",
  },
  {
    title: "دعم التقارير",
    text:
      "يتم تنظيم النتائج المتعلقة بالمناخ والطقس في ملخصات عملية تساعد الفرق الفنية على فهم تعرض الموقع ومخاطر التخطيط.",
  },

];

const deliverables = [
  "ملخصات دعم جوي ومناخي خاصة بالموقع",
  "مراجعة بيانات درجة الحرارة والرطوبة والضغط والأمطار",
  "مدخلات دعم رصد اتجاه وسرعة الرياح",
  "دعم متعلق بالتعرض الشمسي والإشعاع عند الحاجة",
  "تفسير الظروف المناخية للتخطيط الهندسي",
  "ملاحظات مراجعة البيانات لفرق المشاريع والاستشاريين",
  "مدخلات تنسيق الرصد لجمع البيانات الميدانية",
  "ملخصات تقارير موجهة للمشروع للمراجعة الفنية",
];

const applications = [
  "مشاريع الطاقة",
  "مواقع تضاريس مفتوحة",
  "مشاريع صناعية",
  "تخطيط البنية التحتية",
  "مراجعة بيئية",
  "تخطيط المواقع النائية",
  "فهم طويل المدى للموقع",
  "تخطيط الإنشاء",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "دعم البيانات الجوية والمناخية",
  "description": "رصد الطقس، ودعم المحطات الجوية، والتفسير المناخي، والتقارير الفنية لتخطيط المشاريع.",
  "url": "https://terrenintl.com/ar/engineering/meteorological-climate-data-support/",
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
              src="/images/service-meteorological-climate.jpg"
              alt="دعم البيانات الجوية والمناخية"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,168,79,0.18),transparent_38%)]" />
            <MeteoHeroField />
            <div className="meteo-reveal-cloud" aria-hidden="true" />
          </div>

          <div className="container-shell relative flex min-h-[82vh] flex-col justify-center py-24">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 topo-fade-up">
                <span className="font-mono text-sm font-bold text-[#d7a84f]">02</span>
                <span className="h-px w-8 bg-[#d7a84f]/50" />
                <p className="gold-label !mt-0">خدمات الهندسة والمسح</p>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em] topo-fade-up" style={{ animationDelay: "80ms" }}>
                دعم البيانات الجوية والمناخية
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76 topo-fade-up" style={{ animationDelay: "160ms" }}>
                أحمال الرياح، وأنماط الأمطار، ودرجات الحرارة القصوى — المناخ الذي يقع فيه الموقع يشكّل ما يُبنى فيه. تجمع تيرين هذه البيانات الجوية وتفسرها بحيث تتوقف عن كونها تخمينًا وتصبح مدخلًا فعليًا.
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
                بيانات جوية تخدم التخطيط، لا مجرد أرشيف.
              </h2>

              <p className="section-copy mt-6 text-white/70 gsap-heading-sub">
                تعتمد مشاريع الطاقة والبنية التحتية بشكل خاص على افتراضات مناخية تُوضع قبل سنوات من بدء الإنشاء. تعمل تيرين مع محطات الطقس والمستشعرات وبيانات الرصد لبناء صورة واضحة عن تعرض الموقع — الرياح، ودرجة الحرارة، والرطوبة، والأمطار، والظروف الشمسية — وتحوّل ذلك إلى ما يمكن لفرق التخطيط والتصميم الرجوع إليه فعليًا، لا مجرد ملف أرقام خام. يشمل ذلك مواقع مشاريع الطاقة الشمسية والرياح قرب ينبع والجبيل، إضافة إلى التخطيط للبنية التحتية في الرياض وجدة والدمام.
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
              مدخلات جوية ومناخية منظمة لاستخدام المشروع.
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
              النطاق الفني لدعم البيانات المناخية.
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
              مخرجات تقارير للتخطيط والمراجعة.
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
