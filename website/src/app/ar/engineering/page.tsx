import Link from "next/link";
import type { Metadata } from "next";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";
import EngineeringViz from "@/components/EngineeringViz";
import ScrollReveals from "@/components/ScrollReveals";

const pageTitle = "تيرين للهندسة | الإنشاءات والمسح وتوريد المواد";
const pageDescription =
  "تدعم تيرين للهندسة المشاريع الصناعية والإنشائية من خلال خدمات الهندسة والمسح، والأعمال المدنية، والأعمال الكهربائية، وتوريد المواد، وحلول القوى العاملة، ودعم تنفيذ المشاريع.";
const pageUrlAr = "https://terrenintl.com/ar/engineering/";
const pageUrlEn = "https://terrenintl.com/engineering/";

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

const serviceLinks = [
  { title: "خدمات الهندسة والمسح", href: "#survey" },
  { title: "الأعمال المدنية", href: "#civil" },
  { title: "الأعمال الكهربائية", href: "#electrical" },
  { title: "توريد المواد", href: "#supply" },
  { title: "حلول القوى العاملة", href: "#manpower" },
  { title: "القطاعات التي نخدمها", href: "#industries" },
];

const surveyServices = [
  {
    number: "01",
    slug: "topographic-survey",
    viz: "contour" as const,
    image: "/images/service-topographic-survey.jpg",
    title: "المسح الطبوغرافي",
    text: "بيانات الارتفاعات وملامح التضاريس وظروف الموقع التي يحتاجها فريق التصميم قبل أن تبدأ المخططات أصلاً.",
  },
  {
    number: "02",
    slug: "meteorological-climate-data-support",
    viz: "climate" as const,
    image: "/images/service-meteorological-climate.jpg",
    title: "دعم البيانات الجوية والمناخية",
    text: "بيانات الرياح والأمطار ودرجات الحرارة التي تحوّل المناخ من افتراض إلى مدخل تخطيط موثّق.",
  },
  {
    number: "03",
    slug: "hydrological-flood-risk-studies",
    viz: "hydrology" as const,
    image: "/images/service-hydrological-flood-risk.jpg",
    title: "دراسات الهيدرولوجيا ومخاطر الفيضانات",
    text: "أين تتحرك المياه في موقعك، محددة قبل أن تتحول إلى مشكلة صرف بعد الإنشاء.",
  },
  {
    number: "04",
    slug: "drone-ir-thermography",
    viz: "thermal" as const,
    image: "/images/service-drone-ir-thermography.jpg",
    title: "التصوير الحراري بالطائرات المسيّرة",
    text: "بصمات حرارية وأعطال مخفية في الخزانات وخطوط الأنابيب والأسطح، تُرصد بأمان من الجو.",
  },
  {
    number: "05",
    slug: "slope-stabilization",
    viz: "slope" as const,
    image: "/images/service-slope-stabilization.jpg",
    title: "تثبيت المنحدرات",
    text: "علامات عدم الاستقرار في المنحدرات المقطوعة والجسور الترابية، تُكتشف قبل أن تهدد الوصول أو السلامة.",
  },
];

const civilWorks = [
  {
    title: "الخرسانة والأسس",
    text: "تُصب وتُحقن لتثبيت أحمال المعدات ومسارات الأنابيب بالضبط حيث يجب أن تكون.",
  },
  {
    title: "أعمال الحفر",
    text: "حفر وردم وتجهيز بحيث تكون الأرض نفسها جاهزة لما سيُبنى عليها.",
  },
  {
    title: "البنية التحتية",
    text: "الخنادق والطرق وشبكات الصرف التي يعتمد عليها الموقع بمجرد بدء الإنشاء.",
  },
];

const electricalWorks = [
  {
    title: "التركيب",
    text: "لوحات وعلب توصيل وأنظمة إضاءة، مركّبة ومؤرضة حسب المواصفات.",
  },
  {
    title: "أعمال الكابلات",
    text: "مسارات كابلات ممدودة ومسحوبة ومنتهية بدقة، من مدرج إلى آخر.",
  },
  {
    title: "الاختبار والصيانة",
    text: "اختبار وصيانة مستمرة تمنع توقف منشأة قيد التشغيل.",
  },
];

const materialSupply = [
  {
    title: "الأنابيب",
    text: "أنابيب ووصلات وفلنشات وصمامات، موردة حسب المواصفات.",
  },
  {
    title: "الكهرباء",
    text: "كابلات ومدرجات وعلب توصيل جاهزة للتركيب في موعدها.",
  },
  {
    title: "الأجهزة والسلامة",
    text: "أجهزة ومعدات سلامة ومستهلكات الموقع التي يستخدمها الطاقم يوميًا.",
  },
];

const manpower = [
  "القوى العاملة الماهرة",
  "القوى العاملة شبه الماهرة",
  "الكوادر الفنية",
  "العمالة العامة",
  "المشرفون",
  "موظفو السلامة",
];

const industries = [
  "النفط والغاز",
  "البتروكيماويات",
  "توليد الطاقة",
  "البنية التحتية",
  "المياه والصرف الصحي",
  "المصانع الصناعية",
  "الطاقة المتجددة",
  "التعدين والمعادن",
];

const processSteps = [
  "الاستفسار والمتطلبات",
  "التخطيط والهندسة",
  "التعبئة",
  "التنفيذ",
  "الفحص والاختبار",
  "الإنجاز والتسليم",
];

const labelDark =
  "text-sm font-black uppercase tracking-[0.22em] text-black/65";

const labelGold =
  "text-sm font-black uppercase tracking-[0.22em] text-[#d7a84f]";

const sectionTitle =
  "text-[clamp(1.55rem,2.8vw,2.55rem)] font-black leading-[1.12] tracking-[-0.028em]";

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "الهندسة والإنشاءات وتوريد المواد",
  "description": "خدمات الهندسة والمسح، والأعمال المدنية، والأعمال الكهربائية، وتوريد المواد، وحلول القوى العاملة، ودعم تنفيذ المشاريع.",
  "url": "https://terrenintl.com/ar/engineering/",
  "provider": {
    "@type": "Organization",
    "name": "Terren",
    "url": "https://terrenintl.com"
  },
  "areaServed": "SA"
};

export default function EngineeringPageAr() {
  return (
    <div className="lang-ar" dir="rtl" lang="ar">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <SiteHeaderAr />

      <main className="bg-[#fbf4e8] text-black">
        <ScrollReveals />
        {/* HERO */}
        <section className="relative min-h-[70vh] overflow-hidden border-b border-black/10 bg-[#120d09] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(215,168,79,0.18),transparent_28%),radial-gradient(circle_at_15%_70%,rgba(255,255,255,0.08),transparent_30%)]" />

          <div className="container-shell relative flex min-h-[70vh] flex-col justify-center py-24 gsap-heading-group">
            <p className={`${labelGold} gsap-heading-eyebrow`}>الحلول</p>

            <h1 className="mt-8 max-w-4xl text-[clamp(2.2rem,4.4vw,3.95rem)] font-black leading-[1.02] tracking-[-0.04em] text-white gsap-heading-title">
              الهندسة والإنشاءات وتوريد المواد.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 gsap-heading-sub">
              عندما يحتاج المشروع إلى بيانات أرضية موثوقة، أو أيدٍ ماهرة في الموقع، أو مواد تصل في موعدها، تسد تيرين الفجوة بين التخطيط والتنفيذ — من خلال المسح والهندسة، والأعمال المدنية والكهربائية، وتوريد المواد والقوى العاملة. تعمل فرقنا في مواقع بالرياض وجدة والدمام والخبر والمناطق الصناعية في الجبيل، وفي جميع أنحاء المنطقة الشرقية.
            </p>

            <div className="mt-10 flex flex-wrap gap-3 gsap-reveal-stagger">
              {serviceLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-bold text-white/80 transition hover:border-[#d7a84f]/50 hover:text-[#d7a84f]"
                >
                  {link.title}←
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SURVEY SERVICES */}
        <section id="survey" className="gsap-reveal bg-[#fbf4e8] py-24">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>خدمات الهندسة والمسح</p>
              <h2 className={`${sectionTitle} mt-5 text-black gsap-heading-title`}>
                بيانات ميدانية دقيقة ورؤية فنية، قبل اتخاذ أي قرار.
              </h2>
              <p className="section-copy mt-6 text-black/68 gsap-heading-sub">
                من التضاريس والطبوغرافيا إلى المناخ والهيدرولوجيا ومخاطر
                المنحدرات، توفر خدمات المسح والهندسة لدى تيرين الوضوح الفني
                الذي تحتاجه فرق المشاريع قبل بدء التصميم أو الإنشاء أو
                التنفيذ.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 gsap-survey-cards">
              {surveyServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/ar/engineering/${service.slug}/`}
                  className="group relative isolate block min-h-[390px] overflow-hidden rounded-[2rem] border border-black/10 bg-black shadow-xl"
                >
                  <div className="absolute inset-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/50 transition duration-500 group-hover:bg-black/42" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/38 to-black/10" />
                    <EngineeringViz variant={service.viz} className="eng-viz-card" />
                  </div>

                  <div className="relative flex min-h-[390px] flex-col justify-between p-7">
                    <div className="flex items-start justify-between gap-5">
                      <span className="magnetic-open rounded-full border border-[#d7a84f]/45 bg-black/50 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#d7a84f] backdrop-blur transition group-hover:bg-[#d7a84f] group-hover:text-black">
                        <span className="magnetic-open-arrow">←</span> فتح
                      </span>

                      <span className="block h-[3px] w-8 rounded-full bg-[#d7a84f] transition-transform duration-500 group-hover:-translate-x-1" />
                    </div>

                    <div>
                      <h3 className="max-w-md text-[clamp(1.35rem,2vw,1.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white transition-transform duration-500 group-hover:-translate-y-1">
                        {service.title}
                      </h3>

                      <p className="mt-5 max-w-md text-sm leading-7 text-white/76">
                        {service.text}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10">
              <Link href="/ar/engineering/#survey" className="cta-btn cta-dark">
                عرض جميع خدمات المسح
              </Link>
            </div>
          </div>
        </section>

        {/* CIVIL WORKS */}
        <section id="civil" className="gsap-reveal bg-[#120d09] py-24 text-white">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl gsap-heading-group">
              <p className={`${labelGold} gsap-heading-eyebrow`}>الأعمال المدنية</p>
              <h2 className={`${sectionTitle} mt-5 gsap-heading-title`}>
                أعمال مدنية تشمل أعمال الحفر والبنية التحتية.
              </h2>
              <p className="section-copy mt-6 text-white/65 gsap-heading-sub">
                الخرسانة والأسس والطرق والصرف — الأعمال الأساسية التي يعتمد عليها أي موقع صناعي أو إنشائي قبل أن يُبنى أي شيء آخر.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3 gsap-reveal-stagger">
              {civilWorks.map((item) => (
                <div
                  key={item.title}
                  className="soft-card border border-white/10 bg-white/[0.055] p-7 backdrop-blur-xl"
                >
                  <p className="text-2xl text-[#d7a84f]">◆</p>
                  <h3 className="mt-5 text-xl font-black text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-white/62">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ELECTRICAL WORKS */}
        <section id="electrical" className="gsap-reveal bg-[#f4e7d2] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>الأعمال الكهربائية</p>
              <h2 className={`${sectionTitle} mt-5 text-black gsap-heading-title`}>
                أعمال كهربائية تُبقي المصانع والمنشآت تعمل.
              </h2>
              <p className="section-copy mt-6 text-black/68 gsap-heading-sub">
                من تركيب اللوحات إلى سحب الكابلات وتوصيلها، تتولى فرق تيرين الكهربائية الأعمال التي تُشغّل المنشأة — والاختبارات التي تثبت أن ذلك تم بشكل صحيح.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3 gsap-reveal-stagger">
              {electricalWorks.map((item) => (
                <div
                  key={item.title}
                  className="soft-card border border-black/10 bg-white/75 p-7 shadow-sm backdrop-blur"
                >
                  <p className="text-2xl text-[#b98731]">⚡</p>
                  <h3 className="mt-5 text-xl font-black text-black">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-black/62">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MATERIAL SUPPLY */}
        <section id="supply" className="gsap-reveal bg-[#fbf4e8] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>توريد المواد</p>
              <h2 className={`${sectionTitle} mt-5 text-black gsap-heading-title`}>
                مواد تصل عندما يحتاجها الجدول الزمني.
              </h2>
              <p className="section-copy mt-6 text-black/68 gsap-heading-sub">
                توفر تيرين وتورد الأنابيب والمواد الكهربائية والأجهزة ومستهلكات الموقع التي تُبقي المشروع متقدمًا — بحيث لا تتحول تأخيرات التوريد إلى تأخيرات في الإنشاء.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3 gsap-reveal-stagger">
              {materialSupply.map((item) => (
                <div
                  key={item.title}
                  className="soft-card border border-black/10 bg-white/75 p-7 shadow-sm backdrop-blur"
                >
                  <p className="text-2xl text-[#b98731]">+</p>
                  <h3 className="mt-5 text-xl font-black text-black">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-black/62">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MANPOWER */}
        <section id="manpower" className="gsap-reveal bg-[#120d09] py-24 text-white">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl gsap-heading-group">
              <p className={`${labelGold} gsap-heading-eyebrow`}>حلول القوى العاملة</p>
              <h2 className={`${sectionTitle} mt-5 gsap-heading-title`}>
                القوى العاملة التي يحتاجها المشروع المعقد فعليًا.
              </h2>
              <p className="section-copy mt-6 text-white/65 gsap-heading-sub">
                من الحرفيين المهرة إلى موظفي السلامة والمشرفين، تعبئ تيرين طواقم تتناسب مع طبيعة العمل، لا عددًا موحدًا للجميع.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 gsap-reveal-stagger">
              {manpower.map((item) => (
                <div
                  key={item}
                  className="soft-card border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl"
                >
                  <span className="block h-[3px] w-7 rounded-full bg-[#d7a84f]" />
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {item}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="industries" className="gsap-reveal bg-[#f4e7d2] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>القطاعات التي نخدمها</p>
              <h2 className={`${sectionTitle} mt-5 text-black gsap-heading-title`}>
                مصمم لبيئات المشاريع الصعبة.
              </h2>
              <p className="section-copy mt-6 text-black/68 gsap-heading-sub">
                النفط والغاز، وتوليد الطاقة، والبنية التحتية للمياه: قطاعات لا يُعد فيها التأخير أو التهاون بالسلامة أمرًا بسيطًا أبدًا. تعمل تيرين وفق هذا المعيار.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 gsap-reveal-stagger">
              {industries.map((item) => (
                <div
                  key={item}
                  className="soft-card border border-black/10 bg-white/75 p-6 shadow-sm backdrop-blur"
                >
                  <h3 className="text-lg font-black text-black">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="gsap-reveal bg-[#fbf4e8] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>عملية تنفيذ المشروع</p>
              <h2 className={`${sectionTitle} mt-5 text-black gsap-heading-title`}>
                نخطط. ننفذ. ننهي بشكل صحيح.
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 gsap-reveal-stagger">
              {processSteps.map((step, index) => (
                <div
                  key={step}
                  className="soft-card border border-black/10 bg-white/75 p-6 shadow-sm backdrop-blur"
                >
                  <p className="text-sm font-black text-[#b98731]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-5 text-lg font-black text-black">
                    {step}
                  </h3>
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
