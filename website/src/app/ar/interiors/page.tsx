import type { Metadata } from "next";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";

const pageTitle = "تيرين للتصميم الداخلي | التصميم الداخلي وأعمال التشطيب";
const pageDescription =
  "تقدم تيرين للتصميم الداخلي خدمات تطوير المفاهيم، والتصور ثلاثي الأبعاد، وأعمال التشطيب، والمخططات التنفيذية، وأعمال الجبس والديكور، ومراجعة جولات الواقع الافتراضي للمساحات السكنية والتجارية الراقية.";
const pageUrlAr = "https://terrenintl.com/ar/interiors/";
const pageUrlEn = "https://terrenintl.com/interiors/";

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

const vrUrl = "https://www.keypano.com/v/8v94_487d7a746-1776270418.html";

const labelDark =
  "text-sm font-black uppercase tracking-[0.22em] text-black/65";

const labelGold =
  "text-sm font-black uppercase tracking-[0.22em] text-[#d7a84f]";

const interiorTitle =
  "text-[clamp(1.55rem,2.8vw,2.55rem)] font-black leading-[1.12] tracking-[-0.028em]";

const services = [
  {
    number: "01",
    title: "التصميم المفاهيمي",
    text: "تخطيط المساحات، ولوحات الإلهام، وتوجيه المواد، ولغة التصميم قبل بدء العمل الفعلي.",
  },
  {
    number: "02",
    title: "التصور ثلاثي الأبعاد",
    text: "تصورات واقعية توضح الأجواء والنسب والتشطيبات والأثاث والإضاءة.",
  },
  {
    number: "03",
    title: "أعمال التشطيب",
    text: "تنسيق تنفيذ الأسقف، والقواطع، والنجارة، وتشطيبات الجدران، والكسوة، والتسليم النهائي للموقع.",
  },
  {
    number: "04",
    title: "المخططات التنفيذية",
    text: "مخططات، وواجهات، وأبعاد، وتفاصيل، وملاحظات تشطيب مُعدة لتنسيق الموقع.",
  },
  {
    number: "05",
    title: "الجبس والديكور",
    text: "عناصر جبسية كلاسيكية وحديثة، وألواح جدارية زخرفية، وتفاصيل أسقف، وعناصر زخرفية.",
  },
  {
    number: "06",
    title: "جولة الواقع الافتراضي",
    text: "مراجعة مكانية بزاوية 360 درجة تدعم اعتمادًا أسرع وتقلل التعديلات أثناء التنفيذ.",
  },
];

const journey = [
  {
    step: "01",
    title: "الاستكشاف",
    text: "ملخص المشروع، ومراجعة الموقع، وتوجيه الميزانية.",
  },
  {
    step: "02",
    title: "المفهوم",
    text: "التخطيط، والأجواء، وقرارات التصميم الرئيسية.",
  },
  {
    step: "03",
    title: "التصور",
    text: "عروض ثلاثية الأبعاد ومراجعة جولة الواقع الافتراضي.",
  },
  {
    step: "04",
    title: "التفصيل",
    text: "المخططات، والأبعاد، وجداول التشطيبات.",
  },
  {
    step: "05",
    title: "التنفيذ",
    text: "تنسيق الموقع، وأعمال التشطيب، وفحوصات الجودة.",
  },
  {
    step: "06",
    title: "التسليم",
    text: "المراجعة النهائية، ومعالجة الملاحظات، والإغلاق.",
  },
];

const selectedWorks = [
  {
    title: "جناح سكني",
    image: "/images/residential-suite.png",
    text: "منطقة خاصة هادئة بتفاصيل رأس سرير متعددة الطبقات، وتخطيط خزائن، وإضاءة ناعمة، ولوحة مواد راقية.",
  },
  {
    title: "المناطق الرطبة والتخزين",
    image: "/images/wet-area.png",
    text: "محاذاة البلاط، وتوضيع المغاسل، وإضاءة المرايا، وتنسيق الفتحات، وتخطيط تخزين مخفي قبل التنفيذ.",
  },
  {
    title: "مساحات المعيشة",
    image: "/images/living-space.png",
    text: "جدران مميزة، وتخطيط جلوس، وتفاصيل ستائر، وإضاءة تجميلية، وتوازن أثاث في مساحة واحدة متكاملة.",
  },
];

const whyTerren = [
  "توجيه تصميم واضح",
  "توثيق قابل للتنفيذ",
  "دقة في التشطيبات",
  "تنفيذ منسق",
  "أدوات مراجعة رقمية",
  "عملية تضع العميل أولاً",
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "التصميم الداخلي وأعمال التشطيب",
  "description": "تطوير المفاهيم، والتصور ثلاثي الأبعاد، وأعمال التشطيب، والمخططات التنفيذية، وأعمال الجبس والديكور، ومراجعة جولات الواقع الافتراضي للمساحات السكنية والتجارية الراقية.",
  "url": "https://terrenintl.com/ar/interiors/",
  "provider": {
    "@type": "Organization",
    "name": "Terren",
    "url": "https://terrenintl.com"
  },
  "areaServed": "SA"
};

export default function InteriorsPageAr() {
  return (
    <div className="lang-ar" dir="rtl" lang="ar">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <SiteHeaderAr />

      <main className="bg-[#fbf4e8] text-black">
        {/* HERO */}
        <section
          className="animate-hero relative min-h-[92vh] overflow-hidden border-b border-black/10"
          style={{
            backgroundImage:
              "linear-gradient(270deg, rgba(251,244,232,0.97) 0%, rgba(251,244,232,0.88) 38%, rgba(20,14,9,0.36) 72%, rgba(0,0,0,0.62) 100%), url('/images/interior-hero.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(215,168,79,0.22),transparent_28%),radial-gradient(circle_at_15%_70%,rgba(255,255,255,0.24),transparent_30%)]" />

          <div className="container-shell relative grid min-h-[92vh] items-center py-24 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="max-w-3xl">
              <p className={labelDark}>التصميم الداخلي والتشطيب</p>

              <h1 className="mt-8 text-[clamp(2.2rem,4.4vw,3.95rem)] font-black leading-[1.02] tracking-[-0.04em] text-black">
                مساحات مخططة بعناية ووعي.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-black/70">
                نادرًا ما تخرج المساحة كما تخيلتها تمامًا — إلا إذا خطّط أحد لكل تخطيط ومادة ومصدر إضاءة قبل بدء التنفيذ. هذا هو الانضباط الذي تجلبه تيرين إلى كل تصميم داخلي.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href="#selected-works" className="cta-btn cta-dark">
                  عرض الأعمال
                </a>
                <a href="#vr" className="cta-btn cta-gold">
                  جولة الواقع الافتراضي
                </a>
              </div>
            </div>

            <div className="hidden justify-start lg:flex">
              <div className="max-w-sm rounded-[2.4rem] border border-white/35 bg-white/70 p-6 shadow-2xl backdrop-blur-xl">
                <p className="text-xs font-black uppercase tracking-[0.28em] text-black/60">
                  وضوح التصميم
                </p>
                <p className="mt-5 text-3xl font-black leading-tight tracking-[-0.05em] text-black">
                  تفاصيل قابلة للتنفيذ.
                  <br />
                  تسليم سلس.
                </p>
                <div className="mt-6 h-px bg-gradient-to-l from-[#d7a84f] to-transparent" />
                <p className="mt-6 text-sm leading-7 text-black/62">
                  يتم تنسيق كل تخطيط ومادة وطبقة إضاءة وتفصيل تشطيب بحيث
                  تتطابق المساحة النهائية مع الرؤية المعتمدة.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="scroll-reveal relative overflow-hidden bg-[#fbf4e8] py-24">
          <div className="absolute left-[-14rem] top-[-10rem] h-[30rem] w-[30rem] rounded-full bg-[#d7a84f]/18 blur-3xl" />

          <div className="container-shell relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className={labelDark}>من نحن</p>
              <h2 className={`${interiorTitle} mt-5 text-black`}>
                تصاميم داخلية تبدو مكتملة قبل أول يوم في الموقع.
              </h2>
            </div>

            <div className="rounded-[2.4rem] border border-black/10 bg-white/70 p-8 shadow-xl backdrop-blur-xl">
              <p className="section-copy text-black/70">
                تفقد معظم المشاريع الداخلية شيئًا بين لوحة المفهوم والغرفة المكتملة — مادة تُستبدل هنا، تفصيل يُبسّط هناك. تسد تيرين هذه الفجوة بإبقاء التصميم والمخططات وتنفيذ الموقع ضمن عملية واحدة مسؤولة، من أول رسم حتى الجولة النهائية. تمتد مشاريعنا في التصميم الداخلي والتشطيب لتشمل منازل ومساحات تجارية في الرياض وجدة والخبر.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {["وضوح التصميم", "تفاصيل قابلة للتنفيذ", "تسليم سلس"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-black/10 bg-[#f7ead4] p-5"
                    >
                      <p className="text-sm font-black uppercase tracking-[0.14em] text-black/70">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="scroll-reveal bg-[#120d09] py-24 text-white">
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelGold}>ماذا نقدم</p>
              <h2 className={`${interiorTitle} mt-5`}>
                خدمات متكاملة للتصميم الداخلي والتشطيب.
              </h2>
              <p className="section-copy mt-6 text-white/65">
                ست تخصصات، وتسليم واحد متواصل — لا شيء يضيع في تحويل المفهوم إلى شيء قابل للبناء.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="soft-card border border-white/10 bg-white/[0.055] p-7 backdrop-blur-xl"
                >
                  <span className="block h-[3px] w-8 rounded-full bg-[#d7a84f]" />
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em] text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 text-white/62">
                    {service.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT JOURNEY */}
        <section className="scroll-reveal bg-[#f4e7d2] py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className={labelDark}>مراحل المشروع</p>
                <h2 className={`${interiorTitle} mt-5 text-black`}>
                  عملية واضحة من الفكرة إلى التسليم.
                </h2>
              </div>

              <p className="section-copy text-black/68">
                سير عمل منظم يحافظ على وضوح قرارات التصميم، ودقة معلومات
                البناء، واستمرار العمل في الموقع بتأخير أقل.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
              {journey.map((item) => (
                <div
                  key={item.step}
                  className="soft-card border border-black/10 bg-white/75 p-6 shadow-sm backdrop-blur"
                >
                  <p className="text-sm font-black text-[#b98731]">
                    {item.step}
                  </p>
                  <h3 className="mt-5 text-xl font-black text-black">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-black/58">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED WORKS */}
        <section
          id="selected-works"
          className="scroll-reveal bg-[#fbf4e8] py-24 text-black"
        >
          <div className="container-shell">
            <div className="mb-14 max-w-3xl">
              <p className={labelDark}>أعمال داخلية مختارة</p>
              <h2 className={`${interiorTitle} mt-5 text-black`}>
                مساحات حقيقية. توجيه بصري حقيقي.
              </h2>
              <p className="section-copy mt-6 text-black/68">
                مساحات قليلة مكتملة، معروضة بتفاصيل كافية لرؤية كيف يصمد المفهوم فعليًا بعد تنفيذه.
              </p>
            </div>

            <div className="grid gap-7 lg:grid-cols-3">
              {selectedWorks.map((item) => (
                <article
                  key={item.title}
                  className="group overflow-hidden rounded-[2.2rem] border border-black/10 bg-white shadow-xl"
                >
                  <div className="relative h-[420px] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-3xl font-black tracking-[-0.05em] text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-7">
                    <p className="leading-7 text-black/65">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DINING & KITCHEN */}
        <section className="scroll-reveal bg-[#120d09] py-24 text-white">
          <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className={labelGold}>مناطق اجتماعية وعملية</p>
              <h2 className={`${interiorTitle} mt-5`}>
                مساحات الطعام والمطبخ مصممة لتكون قلب المنزل.
              </h2>
              <p className="section-copy mt-7 text-white/65">
                أقوى التصاميم الداخلية تجمع بين الجمال والاستخدام اليومي. تحظى مساحات الطعام والمطبخ بنفس الاهتمام بالتخزين والإضاءة والحركة اليومية الذي تحظى به الغرف المخصصة للانبهار.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  "نسب الطاولة",
                  "سير العمل على الكاونتر",
                  "مناطق الأجهزة",
                  "مشاهد الإضاءة",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"
                  >
                    <p className="font-bold text-white/78">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[2.6rem] border border-[#d7a84f]/25 shadow-2xl">
              <img
                src="/images/dining-kitchen.png"
                alt="تصميم داخلي لمنطقة الطعام والمطبخ"
                className="h-[560px] w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
        </section>

        {/* VR WALKTHROUGH */}
        <section
          id="vr"
          className="scroll-reveal bg-[#f4e7d2] py-24 text-black"
        >
          <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div>
              <p className={labelDark}>مراجعة غامرة</p>

              <h2 className={`${interiorTitle} mt-5 text-black`}>
                تجربة جولة الواقع الافتراضي.
              </h2>

              <p className="section-copy mt-7 max-w-3xl text-black/68">
                الصور والمخططات تكشف جزءًا فقط. تتيح جولة بزاوية 360 درجة للعملاء الشعور بحجم المساحة وإضاءتها قبل أن يُبنى أي جدار. يمكن مسح رمز الاستجابة السريعة أو فتح الجولة مباشرة في نافذة جديدة.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {[
                  "وضوح كل غرفة على حدة",
                  "اعتمادات تصميم أسرع",
                  "ثقة أكبر في التشطيبات",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="soft-card border border-black/10 bg-white/75 p-6 shadow-sm backdrop-blur"
                  >
                    <p className="text-sm font-black text-[#b98731]">
                      0{index + 1}
                    </p>
                    <p className="mt-4 font-black leading-6 text-black">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2.6rem] border border-black/10 bg-white p-8 shadow-2xl">
              <p className={labelDark}>امسح للعرض</p>

              <h3 className="mt-4 text-3xl font-black tracking-[-0.045em] text-black">
                نموذج جولة 360 درجة
              </h3>

              <div className="mt-8 flex flex-col items-center gap-6">
                <div className="rounded-[2rem] border border-black/10 bg-[#fbf4e8] p-6 shadow-inner">
                  <img
                    src="/images/vr-qr.png"
                    alt="رمز الاستجابة السريعة لجولة الواقع الافتراضي"
                    className="h-60 w-60 rounded-2xl object-contain"
                  />
                </div>

                <p className="max-w-sm text-center text-sm leading-6 text-black/58">
                  امسح رمز الاستجابة السريعة أو افتح الجولة مباشرة.
                </p>

                <a
                  href={vrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-btn cta-dark"
                >
                  فتح جولة الواقع الافتراضي
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WHY TERREN */}
        <section className="scroll-reveal bg-[#fbf4e8] py-24 text-black">
          <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className={labelDark}>لماذا تيرين</p>
              <h2 className={`${interiorTitle} mt-5 text-black`}>
                عقلية تصميم وتنفيذ لتسليم أعمال تشطيب متميزة.
              </h2>
              <p className="section-copy mt-7 text-black/68">
                الذوق التصميمي أمر شائع. أما الالتزام به — والحفاظ على التفاصيل المعتمدة سليمة خلال أشهر من العمل الميداني — فهو ما يتعثر فيه معظم شركاء التنفيذ. هذا الثبات هو ما يجعل العملاء يعودون.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {whyTerren.map((item) => (
                <div
                  key={item}
                  className="soft-card border border-black/10 bg-white/75 p-6 shadow-sm backdrop-blur"
                >
                  <span className="block h-[3px] w-7 rounded-full bg-[#b98731]" />
                  <h3 className="mt-4 text-xl font-bold text-black">
                    {item}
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
