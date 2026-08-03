import type { Metadata } from "next";
import Link from "next/link";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";
import ThermalHeroField from "@/components/ThermalHeroField";
import ScrollReveals from "@/components/ScrollReveals";

const pageTitle = "التصوير الحراري بالطائرات المسيّرة";
const pageDescription =
  "تقدم تيرين دعماً في التصوير الحراري بالأشعة تحت الحمراء باستخدام الطائرات المسيّرة لفحص المنشآت الصناعية ومزارع الطاقة الشمسية، والمراجعة المرئية RGB، وتحديد الخلل الحراري، والنتائج المحددة بإحداثيات GPS.";
const pageUrlAr = "https://terrenintl.com/ar/engineering/drone-ir-thermography/";
const pageUrlEn = "https://terrenintl.com/engineering/drone-ir-thermography/";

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
  "دعم الفحص المرئي RGB",
  "دعم المسح بالأشعة تحت الحمراء بالطائرات المسيّرة",
  "تحديد الخلل الحراري",
  "دعم كشف النقاط الساخنة",
  "تنسيق النتائج المحددة بإحداثيات GPS",
  "صور فحص موضحة بالملاحظات",
  "دعم مراجعة حالة الأصول",
  "دعم فحص الخزانات وخطوط الأنابيب وهياكل المصانع",
  "مدخلات تقارير إجراءات ذات أولوية",
];

const methods = [
  {
    title: "المراجعة المرئية الجوية",
    text:
      "تدعم الصور المرئية RGB بالطائرات المسيّرة المراجعة الآمنة للمناطق التي يصعب الوصول إليها، وهياكل المصانع، والأسطح، والخزانات، وخطوط الأنابيب، وأصول المشروع.",
  },
  {
    title: "التقاط البيانات الحرارية",
    text:
      "تدعم الصور بالأشعة تحت الحمراء تحديد الأنماط الحرارية، والنقاط الساخنة، والبصمات الحرارية غير الطبيعية، وأولويات الفحص.",
  },
  {
    title: "تسجيل النتائج",
    text:
      "يمكن تنظيم الملاحظات المرئية والحرارية مع مراجع الموقع، وملاحظات الصور، وتصنيف الشدة لفرق المشاريع.",
  },
  {
    title: "تقارير الفحص",
    text:
      "يتم إعداد نتائج الفحص في مخرجات تقارير عملية تدعم الصيانة، ومراجعة الأصول، واتخاذ قرارات المشروع.",
  },

];

const deliverables = [
  "مجموعات صور فحص مرئية وحرارية",
  "ملاحظات الخلل الحراري والنقاط الساخنة",
  "صور موضحة بالملاحظات للمراجعة الفنية",
  "تنسيق النتائج المحددة بإحداثيات GPS عند الاقتضاء",
  "سجل عيوب أو قائمة ملاحظات الفحص",
  "دعم تصنيف الشدة وأولوية الإجراءات",
  "ملخصات مراجعة حالة الأصول",
  "تقرير فحص منظم لفرق المشاريع",
];

const applications = [
  "منشآت صناعية",
  "أصول النفط والغاز",
  "أنظمة كهربائية",
  "فحص الألواح الشمسية ومزارع الطاقة الشمسية",
  "أصول نائية",
  "منشآت يصعب الوصول إليها",
  "الخزانات وخطوط الأنابيب",
  "مناطق معدات المصانع",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "التصوير الحراري بالطائرات المسيّرة",
  "description": "التصوير الحراري بالأشعة تحت الحمراء لفحص المنشآت الصناعية ومزارع الطاقة الشمسية، والمراجعة المرئية RGB، وتحديد الخلل الحراري، والنتائج المحددة بإحداثيات GPS.",
  "url": "https://terrenintl.com/ar/engineering/drone-ir-thermography/",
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
              src="/images/service-drone-ir-thermography.jpg"
              alt="التصوير الحراري بالطائرات المسيّرة"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/68" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,168,79,0.18),transparent_38%)]" />
            <ThermalHeroField />
            <div className="thermal-reveal-cover" aria-hidden="true" />
          </div>

          <div className="container-shell relative flex min-h-[82vh] flex-col justify-center py-24">
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 topo-fade-up">
                <span className="font-mono text-sm font-bold text-[#d7a84f]">04</span>
                <span className="h-px w-8 bg-[#d7a84f]/50" />
                <p className="gold-label !mt-0">خدمات الهندسة والمسح</p>
              </div>

              <h1 className="mt-6 text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.05] tracking-[-0.035em] topo-fade-up" style={{ animationDelay: "80ms" }}>
                التصوير الحراري بالطائرات المسيّرة
              </h1>

              <p className="section-copy mt-7 max-w-3xl text-white/76 topo-fade-up" style={{ animationDelay: "160ms" }}>
                بعض الأعطال لا تظهر إلا عند النظر بالعين المناسبة. يكشف الفحص الحراري بالأشعة تحت الحمراء بالطائرات المسيّرة لدى تيرين عن خلل حراري في الخزانات وخطوط الأنابيب وهياكل المصانع لا يمكن لجولة ميدانية عادية رصده.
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
                رؤية حرارية لا يوفرها الفحص الأرضي وحده.
              </h2>

              <p className="section-copy mt-6 text-white/70 gsap-heading-sub">
                إرسال شخص للتسلق فوق خزان أو عبور سطح للفحص عن العيوب أمر بطيء، وغالبًا أكثر خطورة مما ينبغي. تجمع طائرات تيرين المسيّرة بين التصوير المرئي القياسي والتصوير الحراري لرصد النقاط الساخنة والخلل الحراري والأعطال المبكرة عبر الأصول الصناعية التي يصعب الوصول إليها — لتحويل فحص يدوي عالي الخطورة إلى فحص أسرع وأكثر أمانًا وأفضل توثيقًا. يشمل ذلك فحص مزارع وألواح الطاقة الشمسية، حيث يكشف التصوير الحراري بسرعة عن الخلايا ضعيفة الأداء والنقاط الساخنة التي تقلل من إنتاج الطاقة. تعمل فرق التصوير الحراري لدينا بانتظام في مجمعات الجبيل وينبع الصناعية والبتروكيماوية، إضافة إلى فحوصات المصانع والمنشآت ومواقع الطاقة الشمسية في الرياض والدمام وجدة.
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
              من الالتقاط الجوي إلى نتائج فحص قابلة للتنفيذ.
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
              النطاق الفني للتصوير الحراري بالطائرات المسيّرة.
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
              مخرجات فحص منظمة لفهم الأصول.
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
