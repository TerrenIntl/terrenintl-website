import Link from "next/link";
import type { Metadata } from "next";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";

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
    title: "المسح الطبوغرافي",
    text: "بيانات الارتفاعات وملامح التضاريس وظروف الموقع التي يحتاجها فريق التصميم قبل أن تبدأ المخططات أصلاً.",
  },
  {
    number: "02",
    slug: "meteorological-climate-data-support",
    title: "دعم البيانات الجوية والمناخية",
    text: "بيانات الرياح والأمطار ودرجات الحرارة التي تحوّل المناخ من افتراض إلى مدخل تخطيط موثّق.",
  },
  {
    number: "03",
    slug: "hydrological-flood-risk-studies",
    title: "دراسات الهيدرولوجيا ومخاطر الفيضانات",
    text: "أين تتحرك المياه في موقعك، محددة قبل أن تتحول إلى مشكلة صرف بعد الإنشاء.",
  },
  {
    number: "04",
    slug: "drone-ir-thermography",
    title: "التصوير الحراري بالطائرات المسيّرة",
    text: "بصمات حرارية وأعطال مخفية في الخزانات وخطوط الأنابيب والأسطح، تُرصد بأمان من الجو.",
  },
  {
    number: "05",
    slug: "slope-stabilization",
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
        {/* HERO */}
        <section className="relative min-h-[70vh] overflow-hidden border-b border-black/10 bg-[#120d09] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(215,168,79,0.18),transparent_28%),radial-gradient(circle_at_15%_70%,rgba(255,255,255,0.08),transparent_30%)]" />

          <div className="container-shell relative flex min-h-[70vh] flex-col justify-center py-24">
            <p className={labelGold}>الحلول</p>

            <h1 className="mt-8 max-w-4xl text-[clamp(2.2rem,4.4vw,3.95rem)] font-black leading-[1.02] tracking-[-0.04em] text-white">
              الهندسة والإنشاءات وتوريد المواد.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70">
              عندما يحتاج المشروع إلى بيانات أرضية موثوقة، أو أيدٍ ماهرة في الموقع، أو مواد تصل في موعدها، تسد تيرين الفجوة بين التخطيط والتنفيذ — من خلال المسح والهندسة، والأعمال المدنية والكهربائية، وتوريد المواد والقوى العاملة. تعمل فرقنا في مواقع بالرياض وجدة والدمام والخبر والمناطق الصناعية في الجبيل، وفي جميع أنحاء المنطقة الشرقية.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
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
        <section id="survey" className="scroll-reveal bg-[#fbf4e8] py-24">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelDark}>خدمات الهندسة والمسح</p>
              <h2 className={`${sectionTitle} mt-5 text-black`}>
                بيانات ميدانية دقيقة ورؤية فنية، قبل اتخاذ أي قرار.
              </h2>
              <p className="section-copy mt-6 text-black/68">
                من التضاريس والطبوغرافيا إلى المناخ والهيدرولوجيا ومخاطر
                المنحدرات، توفر خدمات المسح والهندسة لدى تيرين الوضوح الفني
                الذي تحتاجه فرق المشاريع قبل بدء التصميم أو الإنشاء أو
                التنفيذ.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {surveyServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/ar/engineering/${service.slug}/`}
                  className="group block rounded-[2rem] border border-black/10 bg-white/70 p-8 shadow-sm backdrop-blur-xl transition hover:border-[#d7a84f]/40 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="block h-[3px] w-8 rounded-full bg-[#b98731]" />
                    <span className="text-xs font-black uppercase tracking-[0.18em] text-black/40 transition group-hover:text-[#b98731]">
                      عرض
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-black">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 text-black/65">
                    {service.text}
                  </p>
                  <p className="mt-6 text-sm font-black text-[#b98731]">
                    عرض التفاصيل ←
                  </p>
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
        <section id="civil" className="scroll-reveal bg-[#120d09] py-24 text-white">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelGold}>الأعمال المدنية</p>
              <h2 className={`${sectionTitle} mt-5`}>
                أعمال مدنية تشمل أعمال الحفر والبنية التحتية.
              </h2>
              <p className="section-copy mt-6 text-white/65">
                الخرسانة والأسس والطرق والصرف — الأعمال الأساسية التي يعتمد عليها أي موقع صناعي أو إنشائي قبل أن يُبنى أي شيء آخر.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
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
        <section id="electrical" className="scroll-reveal bg-[#f4e7d2] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelDark}>الأعمال الكهربائية</p>
              <h2 className={`${sectionTitle} mt-5 text-black`}>
                أعمال كهربائية تُبقي المصانع والمنشآت تعمل.
              </h2>
              <p className="section-copy mt-6 text-black/68">
                من تركيب اللوحات إلى سحب الكابلات وتوصيلها، تتولى فرق تيرين الكهربائية الأعمال التي تُشغّل المنشأة — والاختبارات التي تثبت أن ذلك تم بشكل صحيح.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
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
        <section id="supply" className="scroll-reveal bg-[#fbf4e8] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelDark}>توريد المواد</p>
              <h2 className={`${sectionTitle} mt-5 text-black`}>
                مواد تصل عندما يحتاجها الجدول الزمني.
              </h2>
              <p className="section-copy mt-6 text-black/68">
                توفر تيرين وتورد الأنابيب والمواد الكهربائية والأجهزة ومستهلكات الموقع التي تُبقي المشروع متقدمًا — بحيث لا تتحول تأخيرات التوريد إلى تأخيرات في الإنشاء.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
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
        <section id="manpower" className="scroll-reveal bg-[#120d09] py-24 text-white">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelGold}>حلول القوى العاملة</p>
              <h2 className={`${sectionTitle} mt-5`}>
                القوى العاملة التي يحتاجها المشروع المعقد فعليًا.
              </h2>
              <p className="section-copy mt-6 text-white/65">
                من الحرفيين المهرة إلى موظفي السلامة والمشرفين، تعبئ تيرين طواقم تتناسب مع طبيعة العمل، لا عددًا موحدًا للجميع.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
        <section id="industries" className="scroll-reveal bg-[#f4e7d2] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelDark}>القطاعات التي نخدمها</p>
              <h2 className={`${sectionTitle} mt-5 text-black`}>
                مصمم لبيئات المشاريع الصعبة.
              </h2>
              <p className="section-copy mt-6 text-black/68">
                النفط والغاز، وتوليد الطاقة، والبنية التحتية للمياه: قطاعات لا يُعد فيها التأخير أو التهاون بالسلامة أمرًا بسيطًا أبدًا. تعمل تيرين وفق هذا المعيار.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        <section className="scroll-reveal bg-[#fbf4e8] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelDark}>عملية تنفيذ المشروع</p>
              <h2 className={`${sectionTitle} mt-5 text-black`}>
                نخطط. ننفذ. ننهي بشكل صحيح.
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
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
