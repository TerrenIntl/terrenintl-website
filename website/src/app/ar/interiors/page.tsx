import type { Metadata } from "next";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";
import ScrollReveals from "@/components/ScrollReveals";
import VrPortal from "@/components/VrPortal";
import CinematicHeroPortal from "@/components/CinematicHeroPortal";
import InteriorsGallery3D from "@/components/InteriorsGallery3DLoader";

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
        <ScrollReveals />

        {/* البطل السينمائي */}
        <CinematicHeroPortal
          label="التصميم الداخلي وأعمال التشطيب"
          heading="مساحات مصممة بقصد."
          support="نادرًا ما تأتي المساحة كما تخيلتها — إلا إذا خُطط كل توزيع ومادة ومصدر إضاءة قبل بدء التنفيذ."
          imageAlt="التصميم الداخلي من تيرين"
        />

        {/* فيديو الجولة ثلاثية الأبعاد */}
        <section className="ih-video-section">
          <img
            src="/images/portfolio/jawad-exterior-1.jpg"
            alt=""
            aria-hidden="true"
            className="ih-video-fallback"
          />
          <video
            className="ih-video-el"
            src="/videos/exterior-gf-walkthrough.mp4"
            poster="/videos/walkthrough-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-label="جولة معمارية ثلاثية الأبعاد"
          />
          <div className="ih-video-scrim" />
          <div className="ih-video-label">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#d7a84f]">عرض ثلاثي الأبعاد</p>
            <p className="mt-2 text-sm text-white/70">جولة في الواجهة والدور الأرضي</p>
          </div>
        </section>

        {/* بوابة الواقع الافتراضي */}
        <section
          id="vr"
          className="gsap-reveal cine-vr-section relative overflow-hidden bg-black py-28 text-white"
        >
          <div className="absolute inset-0 cine-vr-bg">
            <img
              src="/images/living-space.png"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
            <div className="vr-perspective-grid" aria-hidden="true" />
          </div>

          <div className="container-shell relative">
            <div className="mx-auto max-w-3xl text-center gsap-heading-group">
              <p className={`${labelGold} gsap-heading-eyebrow`}>مراجعة غامرة</p>

              <h2 className={`${interiorTitle} mt-5 gsap-heading-title`}>
                جولة الواقع الافتراضي.
              </h2>

              <p className="section-copy mt-6 text-white/68 gsap-heading-sub">
                الصور والمخططات تكشف جزءًا فقط. جولة بزاوية 360 درجة تتيح للعميل إدراك المقياس والإضاءة قبل بناء أي جدار. ادخل مباشرة أدناه، أو امسح رمز الاستجابة لفتحها على جهازك.
              </p>
            </div>

            <div className="vr-portal-outer mx-auto mt-14 max-w-5xl gsap-reveal">
              <div className="vr-portal-panel">
                <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                  <VrPortal
                    tourUrl={vrUrl}
                    thumbnailUrl="/images/living-space.png"
                    title="جولة 360 درجة"
                  />

                  <div className="text-center lg:text-right">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">امسح للعرض</p>
                    <h3 className="mt-3 text-2xl font-black tracking-[-0.03em] text-white">
                      جولة 360 درجة
                    </h3>

                    <div className="mt-6 flex justify-center lg:justify-end">
                      <div className="vr-qr-frame">
                        <img
                          src="/images/vr-qr.png"
                          alt="رمز الاستجابة السريعة لجولة الواقع الافتراضي"
                          className="h-36 w-36 object-contain"
                        />
                      </div>
                    </div>

                    <a
                      href={vrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-btn cta-gold mt-6 inline-flex"
                    >
                      فتح في نافذة جديدة
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-3 gsap-reveal-stagger">
              {[
                "وضوح لكل غرفة",
                "اعتماد أسرع للتصميم",
                "ثقة أعلى في التشطيب",
              ].map((item, index) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur"
                >
                  <p className="text-sm font-black text-[#d7a84f]">0{index + 1}</p>
                  <p className="mt-3 font-black leading-6 text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* أعمالنا — معرض ثلاثي الأبعاد */}
        <section className="cine-gallery-wrap">
          <div className="cine-gallery-stage">
            <InteriorsGallery3D lang="ar" />

            <div className="cine-gallery-intro">
              <p className="cine-label">أعمالنا</p>
              <h2 className="cine-gallery-heading">
                مساحات حقيقية. رؤية بصرية حقيقية.
              </h2>
            </div>

            <div className="cine-gallery-hint" aria-hidden="true">
              اسحب للاستكشاف
            </div>
          </div>
        </section>

        {/* مساحات المعيشة */}
        <section className="cine-room-wrap">
          <div className="cine-room-stage">
            <div className="cine-room-frame">
              <img
                src="/images/living-space.png"
                alt="تصميم مساحات المعيشة من تيرين"
                className="cine-room-image"
              />
              <div className="cine-room-vignette" />
            </div>

            <div className="cine-room-caption">
              <p className="cine-label">مساحات المعيشة</p>
              <p className="cine-room-text">
                جدران مميزة، وتخطيط جلوس، وإضاءة تجميلية، وتوازن أثاث، في مساحة واحدة متكاملة.
              </p>
            </div>
          </div>
        </section>

        {/* من نحن — بيان تحريري متعدد الطبقات */}
        <section className="cine-statement">
          <span className="cine-ghost-word" aria-hidden="true">الداخلية</span>

          <div className="container-shell cine-statement-inner">
            <div className="cine-statement-image gsap-image-curtain">
              <img
                src="/images/residential-suite.png"
                alt="تفاصيل داخلية سكنية من تيرين"
              />
            </div>

            <div className="cine-statement-copy gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>من نحن</p>

              <h2 className="cine-statement-heading gsap-heading-title">
                مساحات داخلية تبدو مكتملة قبل أول يوم في الموقع.
              </h2>

              <p className="cine-statement-text gsap-heading-sub">
                التصميم والمخططات والتنفيذ ضمن عملية واحدة مسؤولة — من أول رسم حتى الجولة النهائية، في الرياض وجدة والخبر.
              </p>

              <div className="cine-statement-tags gsap-reveal-stagger">
                {["وضوح التصميم", "تفاصيل قابلة للتنفيذ", "تسليم متكامل"].map((item) => (
                  <span key={item} className="cine-statement-tag">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* الخدمات — فهرس معماري */}
        <section className="cine-services gsap-reveal">
          <div className="container-shell">
            <div className="mb-16 max-w-3xl gsap-heading-group">
              <p className={`${labelGold} gsap-heading-eyebrow`}>ما نقدمه</p>
              <h2 className={`${interiorTitle} mt-5 gsap-heading-title`}>
                خدمات متكاملة للتصميم الداخلي وأعمال التشطيب.
              </h2>
              <p className="section-copy mt-6 text-white/65 gsap-heading-sub">
                ست تخصصات، وتسليم واحد متصل.
              </p>
            </div>

            <div className="cine-services-index">
              {services.map((service) => (
                <div key={service.title} className="cine-service-row">
                  <span className="cine-service-num">{service.number}</span>

                  <div className="cine-service-body">
                    <h3 className="cine-service-title">{service.title}</h3>
                    <p className="cine-service-text">{service.text}</p>
                  </div>

                  <span className="cine-service-rule" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* رحلة المشروع */}
        <section className="cine-journey gsap-reveal">
          <div className="container-shell">
            <div className="mb-16 max-w-3xl gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>رحلة المشروع</p>
              <h2 className={`${interiorTitle} mt-5 text-black gsap-heading-title`}>
                عملية واضحة من الفكرة حتى التسليم.
              </h2>
              <p className="section-copy mt-6 text-black/68 gsap-heading-sub">
                سير عمل منظم يبقي قرارات التصميم واضحة وأعمال الموقع متقدمة بتأخير أقل.
              </p>
            </div>

            <div className="cine-journey-track">
              <div className="cine-journey-line" aria-hidden="true">
                <span className="cine-journey-line-fill" />
              </div>

              <div className="cine-journey-steps">
                {journey.map((item) => (
                  <div key={item.step} className="cine-journey-step">
                    <span className="cine-journey-dot" aria-hidden="true" />
                    <p className="cine-journey-num">{item.step}</p>
                    <h3 className="cine-journey-title">{item.title}</h3>
                    <p className="cine-journey-text">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* الطعام والمطبخ */}
        <section className="cine-dining gsap-reveal">
          <div className="cine-dining-image gsap-image-curtain">
            <img
              src="/images/dining-kitchen.png"
              alt="تصميم مساحات الطعام والمطبخ من تيرين"
            />
            <div className="cine-dining-vignette" />
          </div>

          <div className="cine-dining-copy gsap-heading-group">
            <p className={`${labelGold} gsap-heading-eyebrow`}>مساحات اجتماعية ووظيفية</p>

            <h2 className="cine-dining-heading gsap-heading-title">
              مساحات الطعام والمطبخ مصممة لتكون قلب المنزل.
            </h2>

            <p className="cine-dining-text gsap-heading-sub">
              أقوى التصاميم الداخلية تربط الجمال بالروتين اليومي — بنفس العناية بالتخزين والإضاءة والحركة اليومية.
            </p>

            <div className="cine-dining-tags gsap-reveal-stagger">
              {[
                "نسب الطاولة",
                "انسيابية أسطح العمل",
                "مناطق الأجهزة",
                "مشاهد الإضاءة",
              ].map((item) => (
                <span key={item} className="cine-dining-tag">{item}</span>
              ))}
            </div>
          </div>
        </section>

        {/* المشهد الختامي */}
        <section className="cine-finale gsap-reveal">
          <div className="container-shell">
            <div className="cine-finale-inner gsap-heading-group">
              <p className={`${labelDark} gsap-heading-eyebrow`}>لماذا تيرين</p>

              <h2 className="cine-finale-heading gsap-heading-title">
                عقلية التصميم والتنفيذ لتسليم تشطيبات راقية.
              </h2>

              <div className="cine-finale-rule" />

              <p className="cine-finale-text gsap-heading-sub">
                الذوق في التصميم شائع. الالتزام به — والحفاظ على التفاصيل المعتمدة طوال أشهر العمل في الموقع — هو ما يقصّر فيه معظم المنفذين.
              </p>

              <div className="cine-finale-list gsap-reveal-stagger">
                {whyTerren.map((item) => (
                  <p key={item} className="cine-finale-item">{item}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooterAr />
    </div>
  );
}
