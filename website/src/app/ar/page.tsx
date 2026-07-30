import type { Metadata } from "next";
import Link from "next/link";
import SiteHeaderAr from "@/components/SiteHeaderAr";
import SiteFooterAr from "@/components/SiteFooterAr";

const pageTitle = "تيرين | التصميم الداخلي، الهندسة، الإنشاءات وتوريد المواد";
const pageDescription =
  "تقدم تيرين خدمات التصميم الداخلي، وأعمال التشطيب، والهندسة، والإنشاءات، وتوريد المواد، ودعم المشاريع الصناعية في المملكة العربية السعودية.";
const pageUrlAr = "https://terrenintl.com/ar/";
const pageUrlEn = "https://terrenintl.com/";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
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

const services = [
  {
    title: "التصميم الداخلي والتشطيب",
    href: "/ar/interiors/",
    image: "/images/interior-hero.png",
    text: "من أول مفهوم حتى الجولة النهائية: تصورات ثلاثية الأبعاد، واختيار مواد، ومخططات تنفيذية، وتنسيق تشطيب للمساحات السكنية والتجارية الراقية.",
    button: "استكشف التصميم الداخلي",
    tags: [
      "التصميم الداخلي",
      "أعمال التشطيب",
      "التصور ثلاثي الأبعاد",
      "جولة الواقع الافتراضي",
      "المخططات التنفيذية",
    ],
  },
  {
    title: "خدمات الهندسة والمسح",
    href: "/ar/engineering/#survey",
    image: "/images/service-topographic-survey.jpg",
    text: "بيانات التضاريس، والمدخلات المناخية، ومخاطر الفيضانات، والفحص الحراري — الأساس الفني الذي تحتاجه مشاريع البنية التحتية والنفط والغاز والتعدين والصناعة قبل اتخاذ أي قرار تصميم.",
    button: "عرض خدمات المسح",
    tags: [
      "المسح الطبوغرافي",
      "البيانات المناخية",
      "الهيدرولوجيا",
      "التصوير الحراري",
      "تثبيت المنحدرات",
    ],
  },
  {
    title: "الإنشاءات والتوريد ودعم الموقع",
    href: "/ar/engineering/",
    image: "/images/hero-worker-plant.png",
    text: "الأعمال المدنية والكهربائية، وتوريد المواد، والقوى العاملة المناسبة في الموقع — الجانب التنفيذي من المشروع، بين يدي المقاولين والاستشاريين والمطورين.",
    button: "استكشف الهندسة",
    tags: [
      "الأعمال المدنية",
      "الأعمال الكهربائية",
      "توريد المواد",
      "دعم القوى العاملة",
      "دعم المشاريع",
    ],
  },
];

const surveyQuickLinks = [
  {
    title: "المسح الطبوغرافي",
    href: "/ar/engineering/topographic-survey/",
  },
  {
    title: "البيانات الجوية والمناخية",
    href: "/ar/engineering/meteorological-climate-data-support/",
  },
  {
    title: "الهيدرولوجيا ومخاطر الفيضانات",
    href: "/ar/engineering/hydrological-flood-risk-studies/",
  },
  {
    title: "التصوير الحراري بالطائرات المسيّرة",
    href: "/ar/engineering/drone-ir-thermography/",
  },
  {
    title: "تثبيت المنحدرات",
    href: "/ar/engineering/slope-stabilization/",
  },
];

const capabilityCards = [
  {
    title: "تصور",
    text: "مفاهيم وتصورات ثلاثية الأبعاد وجولات واقع افتراضي تتيح لك رؤية المساحة قبل بناء أي جدار.",
  },
  {
    title: "مسح",
    text: "بيانات التضاريس والهيدرولوجيا والمناخ والتصوير الحراري — الصورة الفنية التي يحتاجها المشروع قبل بدء الحفر.",
  },
  {
    title: "دعم",
    text: "الأعمال المدنية والكهربائية والمواد والقوى العاملة، منسقة بحيث يُنجز المشروع فعليًا، لا أن يُبدأ فقط.",
  },
];

const trustPoints = [
  "التصميم الداخلي",
  "التصور ثلاثي الأبعاد والواقع الافتراضي",
  "خدمات المسح الهندسي",
  "المسح الطبوغرافي",
  "الهيدرولوجيا ومخاطر الفيضانات",
  "التصوير الحراري بالطائرات المسيّرة",
  "الأعمال المدنية والكهربائية",
  "توريد المواد",
];

export default function HomePageAr() {
  return (
    <div className="lang-ar" dir="rtl" lang="ar">
      <SiteHeaderAr />

      <main className="bg-[#050505] text-white">
        {/* HERO */}
        <section className="relative min-h-[92vh] overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 hero-grid opacity-35" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,168,79,0.20),transparent_30%),linear-gradient(225deg,#050505_0%,#101010_52%,#050505_100%)]" />

          <div className="container-shell relative hero-shell">
            <div>
              <p className="gold-label">التصميم الداخلي • المسح • دعم المشاريع</p>

              <div className="mt-8">
                <div className="logo-chip sweep terren-logo-badge-final">
                  <span className="terren-logo-crop-final">
                    <img
                      src="/images/terren-logo.png"
                      alt="شعار تيرين"
                      className="terren-logo-img-final"
                    />
                  </span>
                </div>
              </div>

              <h1 className="hero-title mt-10 max-w-5xl">
                مساحات مصممة بوعي. مواقع تُدار بانضباط.
              </h1>

              <p className="section-copy mt-8 max-w-3xl muted-light">
                تعمل تيرين على نوعين مختلفين تمامًا من المشاريع: مساحات داخلية راقية تتشكل من خلال التصميم والتصور والتنفيذ المنضبط، وأعمال هندسية تقنية — مسح، وأعمال مدنية وكهربائية، وتوريد مواد — لمواقع في جميع أنحاء المملكة العربية السعودية حيث تُحدث الدقة فرقًا فعليًا.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/ar/interiors/" className="cta-btn cta-gold">
                  استكشف التصميم الداخلي
                </Link>

                <Link
                  href="/ar/engineering/#survey"
                  className="cta-btn cta-outline"
                >
                  خدمات الهندسة
                </Link>
              </div>
            </div>

            <div className="hero-media float-soft">
              <div className="hero-media-badge">
                <p className="gold-label">قدرات تيرين</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {["تصور", "مسح", "دعم", "توريد"].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-bold text-white/75"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR SERVICES */}
        <section className="dark-section scroll-reveal py-24">
          <div className="container-shell">
            <div className="mb-14 max-w-4xl">
              <p className="gold-label">خدماتنا</p>

              <h2 className="section-title mt-5">
                مساحات، ومواقع، وكل ما هو فني بينهما.
              </h2>

              <p className="section-copy mt-6 muted-light">
                سواء كان العمل صالة معيشة أو موقع عمل، تعمل تيرين في ثلاثة مسارات: التصميم الداخلي والتشطيب، وأعمال الهندسة والمسح، وموارد الإنشاء — الأعمال المدنية والكهربائية والمواد والقوى العاملة — التي تُبقي المشروع متقدمًا.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group relative isolate min-h-[520px] overflow-hidden rounded-[2.4rem] border border-white/10 bg-black shadow-2xl"
                >
                  <div className="absolute inset-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/56 transition duration-500 group-hover:bg-black/46" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/10" />
                  </div>

                  <div className="relative flex min-h-[520px] flex-col justify-between p-7">
                    <div>
                      <p className="gold-label">خدمة</p>

                      <h3 className="mt-5 max-w-md text-[clamp(1.45rem,2.3vw,2.2rem)] font-black leading-[1.08] tracking-[-0.03em] text-white">
                        {service.title}
                      </h3>

                      <p className="mt-5 max-w-md text-sm leading-7 text-white/76">
                        {service.text}
                      </p>
                    </div>

                    <div>
                      {service.title === "خدمات الهندسة والمسح" ? (
                        <>
                          <div className="mb-6 grid gap-2">
                            {surveyQuickLinks.map((link) => (
                              <Link
                                key={link.title}
                                href={link.href}
                                className="group/link flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm font-bold text-white/78 backdrop-blur transition hover:border-[#d7a84f]/60 hover:bg-[#d7a84f] hover:text-black"
                              >
                                <span>{link.title}</span>
                                <span className="text-[#d7a84f] transition group-hover/link:text-black">
                                  ←
                                </span>
                              </Link>
                            ))}
                          </div>

                          <Link href={service.href} className="cta-btn cta-gold">
                            عرض جميع خدمات المسح
                          </Link>
                        </>
                      ) : (
                        <>
                          <div className="mb-7 flex flex-wrap gap-2">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-2 text-xs font-bold text-white/72 backdrop-blur"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <Link href={service.href} className="cta-btn cta-gold">
                            {service.button}
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="light-section scroll-reveal py-24 text-black">
          <div className="container-shell">
            <div className="mb-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="dark-label">القدرات</p>

                <h2 className="section-title mt-5 text-black">
                  تصور. مسح. تنفيذ.
                </h2>
              </div>

              <p className="section-copy text-black/68">
                وضوح التصميم، والدقة الفنية، وجاهزية التنفيذ — معظم الشركات تتفوق في واحدة من هذه. بُنيت تيرين لتجمع الثلاثة تحت سقف واحد.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {capabilityCards.map((item) => (
                <div key={item.title} className="light-card soft-card p-8">
                  <span className="icon-chip mb-7">◆</span>

                  <h3 className="text-3xl font-black tracking-[-0.04em] text-black">
                    {item.title}
                  </h3>

                  <p className="mt-5 leading-7 text-black/64">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="bg-white scroll-reveal py-24 text-black">
          <div className="container-shell grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div>
              <p className="dark-label">عن تيرين</p>

              <h2 className="section-title mt-5 text-black">
                تأسست في المملكة العربية السعودية، لمتطلبات مشاريعها.
              </h2>
            </div>

            <div>
              <p className="section-copy text-black/70">
                تعمل تيرين على طرفي المشروع: مساحات داخلية راقية من جهة، ودعم تقني في المسح والإنشاءات الصناعية من جهة أخرى. مزيج غير معتاد، لكن الانضباط الأساسي واحد — ضبط التفاصيل قبل أن تتحول إلى تكلفة إضافية.
              </p>

              <p className="section-copy mt-6 text-black/70">
                هذا يعني تنسيقًا فعليًا بين التصميم والتنفيذ، وتواصلًا مباشرًا مع العملاء، ومستوى متابعة لا يتغير بتغير حجم المشروع. تعمل فرقنا في الرياض وجدة والدمام والخبر والجبيل، وفي بعض المشاريع الإقليمية خارج المملكة العربية السعودية.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                {trustPoints.map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-black/10 bg-[#fbf4e8] px-5 py-3 text-sm font-bold text-black/68"
                  >
                    {point}
                  </span>
                ))}
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {[
                  {
                    title: "رؤية بصرية واضحة",
                    text: "شاهد المساحة بتقنية ثلاثية الأبعاد والواقع الافتراضي قبل طلب أي مادة.",
                  },
                  {
                    title: "بيانات موثوقة",
                    text: "بيانات تضاريس ومناخ وهيدرولوجيا محققة ميدانيًا، لا افتراضات.",
                  },
                  {
                    title: "جاهزية المشروع",
                    text: "المواد والقوى العاملة جاهزة قبل الحاجة إليها، لا بعدها.",
                  },
                  {
                    title: "التركيز على المملكة العربية السعودية",
                    text: "معرفة عميقة بظروف المشاريع والأنظمة والتضاريس في المملكة العربية السعودية.",
                  },
                ].map((item) => (
                  <div key={item.title} className="light-card soft-card p-6">
                    <h3 className="text-xl font-black text-black">
                      {item.title}
                    </h3>
                    <p className="mt-3 leading-7 text-black/62">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="gold-section scroll-reveal py-24">
          <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="dark-label">تواصل معنا</p>

              <h2 className="section-title mt-5 text-black">
                لنتحدث عن مشروعك القادم.
              </h2>

              <p className="section-copy mt-6 max-w-3xl text-black/70">
                شاركنا متطلباتك، وسيقوم فريقنا بمراجعة نوع الخدمة ونطاق
                المشروع والموقع قبل الرد عليك.
              </p>

              <div className="mt-10 rounded-[2rem] bg-black p-7 text-white shadow-2xl">
                <div className="space-y-6">
                  <div>
                    <p className="gold-label">البريد الإلكتروني</p>
                    <p className="mt-2 text-lg font-black" dir="ltr">
                      info@terrenintl.com
                    </p>
                  </div>

                  <div>
                    <p className="gold-label">الهاتف</p>
                    <p className="mt-2 text-lg font-black" dir="ltr">
                      +966 59 199 2865 / +966 53 185 0685
                    </p>
                  </div>

                  <div>
                    <p className="gold-label">الموقع</p>
                    <p className="mt-2 text-lg font-black">
                      المملكة العربية السعودية
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <form
              action="https://formspree.io/f/xeebbrdr"
              method="POST"
              className="rounded-[2.4rem] border border-black/10 bg-white p-7 shadow-2xl"
            >
              <input
                type="hidden"
                name="_subject"
                value="استفسار جديد من موقع تيرين (عربي)"
              />

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    الاسم
                  </label>
                  <input
                    required
                    name="name"
                    type="text"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    الشركة
                  </label>
                  <input
                    name="company"
                    type="text"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    البريد الإلكتروني
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    رقم الهاتف
                  </label>
                  <input
                    required
                    name="phone"
                    type="tel"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    موقع المشروع
                  </label>
                  <input
                    name="project-location"
                    type="text"
                    placeholder="المملكة العربية السعودية / إقليمي"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition placeholder:text-black/35 focus:border-[#d7a84f]"
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                    الخدمة المطلوبة
                  </label>
                  <select
                    required
                    name="service-required"
                    className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      اختر الخدمة
                    </option>
                    <option>التصميم الداخلي والتشطيب</option>
                    <option>التصور ثلاثي الأبعاد / جولة الواقع الافتراضي</option>
                    <option>المسح الطبوغرافي</option>
                    <option>دعم البيانات الجوية والمناخية</option>
                    <option>دراسات الهيدرولوجيا ومخاطر الفيضانات</option>
                    <option>التصوير الحراري بالطائرات المسيّرة</option>
                    <option>تثبيت المنحدرات</option>
                    <option>الأعمال المدنية</option>
                    <option>الأعمال الكهربائية</option>
                    <option>توريد المواد</option>
                    <option>دعم القوى العاملة</option>
                    <option>استفسار عام</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label className="text-xs font-black uppercase tracking-[0.16em] text-black/55">
                  الرسالة
                </label>
                <textarea
                  required
                  name="message"
                  rows={6}
                  className="mt-2 w-full rounded-2xl border border-black/10 bg-[#fbf4e8] px-4 py-4 text-black outline-none transition focus:border-[#d7a84f]"
                />
              </div>

              <button type="submit" className="cta-btn cta-dark mt-7 w-full">
                إرسال الاستفسار
              </button>

              <p className="mt-5 text-center text-sm leading-6 text-black/50">
                سيقوم فريق تيرين بمراجعة استفسارك والتواصل معك عبر بيانات
                الاتصال المقدمة.
              </p>
            </form>
          </div>
        </section>
      </main>

      <SiteFooterAr />
    </div>
  );
}
