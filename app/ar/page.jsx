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
              جديد • قوالب واستوديو الثيمات
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              مواقع حديثة تُبنى بسرعة وبنتائج مذهلة
            </h1>
            <p className="mt-5 text-base sm:text-lg text-foreground/80">
              Brand منصة لبناء المواقع الحديثة تساعد المستقلين والوكالات على تصميم وإطلاق مواقع عالية الأداء بدون كتابة كود.
            </p>
            <div className="mt-8 flex items-center justify-center">
              <a href="#cta" className="rounded-full bg-foreground text-background px-8 py-3 font-semibold hover:opacity-90">ابدأ الآن</a>
            </div>
            <p className="mt-3 text-xs text-foreground/60">لا تحتاج بطاقة بنكية</p>
          </div>
        </div>
      </section>

      <section id="features" className="py-20" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">كل ما تحتاجه للانطلاق</h2>
            <p className="mt-3 text-foreground/75">تصميم متجاوب، أدوات SEO، واستضافة سريعة.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'قوالب احترافية', desc: 'ابدأ من قوالب مصقولة ومكتبات أقسام جاهزة.' },
              { title: 'محرر مرئي', desc: 'سحب وإفلات وتحكم دقيق بالتخطيط.' },
              { title: 'تصميم متجاوب', desc: 'مظهر رائع على كل الشاشات.' },
              { title: 'أدوات SEO مدمجة', desc: 'وسوم، خرائط مواقع، مخطط بيانات، وتحويلات.' },
              { title: 'نماذج وتحليلات', desc: 'جمع العملاء المحتملين وتتبع الأداء.' },
              { title: 'استضافة وشبكة CDN', desc: 'نشر بنقرة واحدة مع SSL مجاني وسرعة عالية.' },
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

      <section id="pricing" className="py-20 border-t border-white/10" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">باقات للمستقلين والوكالات</h2>
            <p className="mt-3 text-foreground/75">نطاق واضح وتسليم سريع وقابلية للتوسع.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              { name: 'موقع بداية', price: '$499', note: 'مرة واحدة', cta: 'اطلب عرض سعر', href: '#cta', features: ['1‑3 صفحات', 'متجاوب', 'نموذج تواصل', 'تهيئة SEO أساسية'] },
              { name: 'موقع أعمال', price: '$1,499', note: 'مرة واحدة', cta: 'اطلب عرض سعر', href: '#cta', features: ['حتى 8 صفحات', 'مدونة', 'تكاملات (CRM/نماذج)', 'SEO داخل الصفحات'] },
              { name: 'متجر إلكتروني', price: '$2,499', note: 'مرة واحدة', cta: 'اطلب عرض سعر', href: '#cta', features: ['كتالوج منتجات', 'الدفع والطلبات', 'إدارة مخزون أساسية', 'التقاط بريد'] },
              { name: 'خطة رعاية', price: '$79', note: '/شهر', cta: 'ابدأ الخطة', href: '#cta', features: ['استضافة وتحديثات', 'تقارير تحليلات', 'تعديلات بسيطة', 'دعم أولوية'] },
            ].map((tier) => (
              <div key={tier.name} className="rounded-lg border border-white/10 p-6 bg-white/[0.02] flex flex-col hover:lift" data-reveal>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold">{tier.name}</h3>
                  <div className="text-2xl font-bold">{tier.price}<span className="text-sm font-normal text-foreground/70">{tier.note}</span></div>
                </div>
                <ul className="mt-6 space-y-2 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2"><span className="mt-1 inline-block h-2 w-2 rounded-full bg-foreground" />{f}</li>
                  ))}
                </ul>
                <a href={tier.href} className="mt-6 rounded bg-foreground text-background px-4 py-2 text-center font-medium hover:opacity-90">{tier.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="py-20" data-reveal>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-xl border border-white/10 p-8 text-center bg-white/[0.02]">
            <h3 className="text-2xl font-bold">جاهز لبدء مشروعك؟</h3>
            <p className="mt-3 text-foreground/75">ابدأ اليوم وسنعود إليك خلال 24 ساعة.</p>
            <SubscribeForm />
            <p className="mt-2 text-xs text-foreground/60">تجربة مجانية 14 يومًا • إلغاء في أي وقت</p>
          </div>
        </div>
      </section>
    </>
  );
}



