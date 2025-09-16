import Testimonials from "../Testimonials";
import Image from "next/image";
import SubscribeForm from "../SubscribeForm";

export default function HomeAr() {
  return (
    <>
      <section className="relative overflow-hidden" data-reveal>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),rgba(99,102,241,0)_60%)]" />
        <div className="container mx-auto px-4 pt-20 pb-24 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
              جديد • وكالة شاملة
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              نحن لا نبني مواقع فقط. نحن نبني هويات رقمية.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-foreground/80">
              براند هي وكالة مواقع حديثة تساعد أصحاب المشاريع على تصميم، إطلاق، وتطوير مواقع وهوية رقمية عالية التحويل.
            </p>
            <div className="mt-8 flex items-center justify-center">
              <a href="#cta" className="rounded-full bg-foreground text-background px-8 py-3 font-semibold hover:opacity-90">
                ابدأ الآن
              </a>
            </div>
            <p className="mt-3 text-xs text-foreground/60">لا حاجة لبطاقة بنكية</p>
          </div>
        </div>
      </section>

      <section id="logos" className="py-10" data-reveal>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-center gap-6 opacity-70">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center justify-center">
                <Image src="/EARLY_LATE-removebg-preview.png" alt="ak" width={60} height={32} className="rounded" unoptimized />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-20" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">كل ما تحتاجه للانطلاق</h2>
            <p className="mt-3 text-foreground/75">
              من الفكرة حتى الإطلاق مع تصميم متجاوب، تحسين محركات البحث، وأدوات الأداء.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "تصميم مواقع مخصص", desc: "تصاميم تعكس هوية علامتك وتشد انتباه جمهورك." },
              { title: "تجربة مستخدم سلسة", desc: "تخطيطات بديهية وتنقل سلس مُهيأ لكل الأجهزة." },
              { title: "تطوير متجاوب", desc: "مواقع تتكيف بانسيابية عبر سطح المكتب، الأجهزة اللوحية، والهواتف." },
              { title: "تحسين محركات البحث", desc: "تهيئة SEO داخل الصفحات لزيادة الظهور وتحسين الترتيب." },
              { title: "نماذج وتحليلات", desc: "نماذج ذكية وأدوات تتبع لتحويل الزوار إلى عملاء." },
              { title: "استضافة آمنة وسريعة", desc: "استضافة موثوقة مع شهادات SSL وتسريع عالمي." },
            ].map((f) => (
              <div key={f.title} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:lift" data-reveal>
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-70" />
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-400/30 to-indigo-600/30" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-foreground/75">{f.desc}</p>
                <div className="mt-4 text-xs text-indigo-300/80">اعرف المزيد →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 border-y border-white/10 bg-white/[0.02]" data-reveal>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "قوالب مواقع احترافية", desc: "نصمم قوالب حديثة ومصقولة تمنح عملك حضوراً قوياً على الإنترنت." },
              { title: "تصميم بصري وتفاعلي", desc: "فريقنا يبني تخطيطات جذابة بتفاصيل دقيقة لمظهر مثالي." },
              { title: "تطوير متجاوب", desc: "نضمن أن موقعك يظهر ويعمل بكفاءة على كل الأجهزة." },
              { title: "إعداد وتحسين SEO", desc: "من الوسوم حتى خرائط المواقع، نُهيّئ موقعك لتحسين الترتيب." },
              { title: "نماذج وتتبع الأداء", desc: "نربط نماذج جمع العملاء والتحليلات لمساعدتك على قياس النمو." },
              { title: "استضافة آمنة وسريعة", desc: "موقعك يُستضاف مع SSL مجاني ومُحسّن للسرعة العالمية." },
            ].map((s, i) => (
              <div key={s.title} className="rounded-lg border border-white/10 p-6 hover:lift" data-reveal>
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background text-sm font-bold">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-foreground/75">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section id="pricing" className="py-20 border-t border-white/10" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">باقات للمستقلين والوكالات</h2>
            <p className="mt-3 text-foreground/75">نطاق واضح، تسليم سريع، وقابلية للتوسع.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              { name: "موقع بداية", price: "$150", note: "مرة واحدة", cta: "اطلب عرض سعر", href: "#cta", features: ["1-3 صفحات", "متجاوب", "نموذج تواصل", "تهيئة SEO أساسية"] },
              { name: "موقع أعمال", price: "$200", note: "مرة واحدة", cta: "اطلب عرض سعر", href: "#cta", features: ["حتى 8 صفحات", "مدونة", "تكاملات (CRM/نماذج)", "SEO داخل الصفحات"] },
              { name: "متجر إلكتروني", price: "$250", note: "مرة واحدة", cta: "اطلب عرض سعر", href: "#cta", features: ["كتالوج منتجات", "الدفع والطلبات", "إدارة مخزون أساسية", "التقاط بريد"] },
              { name: "خطة رعاية", price: "$79", note: "/شهر", cta: "ابدأ الخطة", href: "#cta", features: ["استضافة وتحديثات", "تقارير تحليلات", "تعديلات بسيطة", "دعم أولوية"] },
            ].map((tier) => (
              <div key={tier.name} className="rounded-lg border border-white/10 p-6 bg-white/[0.02] flex flex-col hover:lift" data-reveal>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold">{tier.name}</h3>
                  <div className="text-2xl font-bold">
                    {tier.price}
                    <span className="text-sm font-normal text-foreground/70">{tier.note}</span>
                  </div>
                </div>
                <ul className="mt-6 space-y-2 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-foreground" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={tier.href} className="mt-6 rounded bg-foreground text-background px-4 py-2 text-center font-medium hover:opacity-90">
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="py-20" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-xl border border-white/10 p-8 text-center bg-white/[0.02]">
            <h3 className="text-2xl font-bold">جاهز لبدء موقعك؟</h3>
            <p className="mt-3 text-foreground/75">أطلق موقعاً متقناً وعالي التحويل اليوم.</p>
            <SubscribeForm />
            <p className="mt-2 text-xs text-foreground/60">تجربة مجانية 14 يومًا • إلغاء في أي وقت</p>
          </div>
        </div>
      </section>
    </>
  );
}
