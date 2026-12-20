import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  Bot,
  BarChart3,
  ChevronDown,
  HelpCircle,
  Info,
  Megaphone,
  MessageSquare,
  Send,
  Sparkle,
  TrendingUp,
  Users,
  XCircle,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { PublicHeader } from '../components/layout/PublicHeader';
import { MainFooter } from '../components/layout/MainFooter';
import { CampaignRoiMockCard } from '../components/landing/CampaignRoiMockCard';
import { LandingPricingSection } from '../components/landing/LandingPricingSection';
import { usePlansConfig } from '../hooks/usePlansConfig';

const problemSolutions: { problem: string; solution: string }[] = [
  {
    problem: 'فروش اون روز بالا رفت، ولی نمی‌دونی از تبلیغ بود یا مشتری ثابت خودت',
    solution: 'مقایسه خودکار فروش بعد از تبلیغ با میانگین ۲۸ روز قبل',
  },
  {
    problem: 'وقت نداری هر فروش دایرکتی رو تو اکسل یا دفتر وارد کنی',
    solution: 'ثبت فاکتور با یه پیام کوتاه تو تلگرام',
  },
  {
    problem: 'مشتری یه بار می‌خره و گم می‌شه',
    solution: 'دیدن مشتری‌های وفادار، تکرار خرید و بهترین روزهای فروش',
  },
];

const steps: {
  number: string;
  title: string;
  description: React.ReactNode;
  icon: React.FC<{ className?: string }>;
  badgeClass: string;
  example?: React.ReactNode;
}[] = [
  {
    number: '۱',
    title: 'فروش‌هات رو وارد کن',
    description: (
      <>
        با یه پیام تو ربات تلگرام{' '}
        <a
          href="https://t.me/Shopeek_Bot"
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className="font-bold text-accent-600 hover:underline inline-block"
        >
          @Shopeek_Bot
        </a>{' '}
        (مثلاً «۱ میلیون کفش ورزشی امیر نوری»)، ثبت مستقیم تو پنل، یا آپلود اکسل/CSV (تا ۱۰ مگابایت، با تشخیص خودکار ستون‌های فارسی و تکراری).
      </>
    ),
    icon: Send,
    badgeClass: 'bg-accent-50 text-accent-700 border-accent-200',
    example: (
      <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200/80 p-3 text-xs space-y-2">
        <div className="flex justify-start">
          <span className="inline-block rounded-2xl rounded-tr-xs bg-accent-600 text-white px-3 py-1.5 font-medium">
            ۱ میلیون کفش ورزشی امیر نوری
          </span>
        </div>
        <div className="flex justify-end">
          <span className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-xs bg-white border border-slate-200 text-slate-700 px-3 py-1.5 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            ثبت شد: ۱٬۰۰۰٬۰۰۰ تومان • امیر نوری
          </span>
        </div>
      </div>
    ),
  },
  {
    number: '۲',
    title: 'کمپین تبلیغاتیت رو ثبت کن',
    description: 'فقط تاریخ و هزینه تبلیغ استوری یا بلاگر رو وارد کن.',
    icon: Megaphone,
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    example: (
      <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200/80 p-3 text-xs flex items-center justify-between gap-2">
        <div>
          <span className="block font-bold text-slate-800">استوری بلاگر - کمپین پاییزی</span>
          <span className="text-[11px] text-slate-500">تاریخ: ۲۰ آبان</span>
        </div>
        <span className="shrink-0 font-bold text-slate-900 bg-white border border-slate-200 rounded-xl px-2.5 py-1">
          ۲ میلیون تومان
        </span>
      </div>
    ),
  },
  {
    number: '۳',
    title: 'نتیجه واقعی رو ببین',
    description:
      'نرخ بازگشت (ROAS)، تعداد مشتری جدید، هزینه جذب هر مشتری (CAC)، و مقایسه با ۲۸ روز قبل.',
    icon: TrendingUp,
    badgeClass: 'bg-brand-50 text-brand-700 border-brand-200',
    example: (
      <div className="mt-4 rounded-2xl bg-brand-50/70 border border-brand-200/80 p-3 text-xs grid grid-cols-3 gap-2 text-center">
        <div>
          <span className="block text-[10px] text-brand-700">ROAS</span>
          <strong className="font-black text-brand-900">۳٫۸×</strong>
        </div>
        <div className="border-x border-brand-200/70">
          <span className="block text-[10px] text-brand-700">مشتری جدید</span>
          <strong className="font-black text-brand-900">۱۶ نفر</strong>
        </div>
        <div>
          <span className="block text-[10px] text-brand-700">CAC</span>
          <strong className="font-black text-brand-900">۱۲۵ هزار</strong>
        </div>
      </div>
    ),
  },
];

const capabilities: {
  title: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  iconClass: string;
  spanClass: string;
}[] = [
  {
    title: 'ثبت فروش در ۵ ثانیه',
    description: 'تلگرام با هوش مصنوعی + فرم سریع وب + اکسل',
    icon: Zap,
    iconClass: 'bg-accent-50 text-accent-600 border-accent-200/80',
    spanClass: 'md:col-span-5',
  },
  {
    title: 'داشبورد شفاف فروش',
    description:
      'درآمد، تعداد سفارش، میانگین سبد خرید، پیک روزهای هفته، ۵ محصول پرفروش، پیش‌بینی فروش فردا',
    icon: BarChart3,
    iconClass: 'bg-brand-50 text-brand-600 border-brand-200/80',
    spanClass: 'md:col-span-7',
  },
  {
    title: 'شناخت مشتری‌های وفادار',
    description:
      'لیست مشتری‌ها با مجموع خرید، تعداد سفارش، تفکیک مشتری جدید و تکراری، یادداشت تعامل',
    icon: Users,
    iconClass: 'bg-amber-50 text-amber-700 border-amber-200/80',
    spanClass: 'md:col-span-7',
  },
  {
    title: 'دستیار و مشاور هوشمند فارسی',
    description: 'پیشنهادهای خودکار بر اساس داده‌های فروش و چت مستقیم با داده‌های فاکتورها',
    icon: Bot,
    iconClass: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
    spanClass: 'md:col-span-5',
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: 'ثبت فروش چقدر وقت می‌گیره؟',
    a: 'فقط چند ثانیه. با یک پیام کوتاه در ربات تلگرام @Shopeek_Bot یا فرم سریع پنل ثبت می‌شه، و اگر سابقه فروش داری می‌تونی کل فایل اکسل رو یکجا آپلود کنی.',
  },
  {
    q: 'برای تست ۱۴ روزه نیاز به کارت بانکی هست؟',
    a: 'خیر؛ فقط با شماره موبایل ثبت‌نام می‌کنی و بدون وارد کردن کارت بانکی، ۱۴ روز کامل به امکانات شاپیک دسترسی داری.',
  },
  {
    q: 'می‌تونم اکسل فعلیم رو وارد کنم؟',
    a: 'بله؛ فایل اکسل یا CSV تا حجم ۱۰ مگابایت پشتیبانی می‌شه. ستون‌های فارسی به‌صورت خودکار تشخیص داده می‌شن و فاکتورهای تکراری قبل از ثبت شناسایی می‌شن.',
  },
  {
    q: 'سود خالص هر محصول رو هم حساب می‌کنه؟',
    a: 'خیر؛ شاپیک ابزار حسابداری یا محاسبه بهای تمام‌شده نیست. تمرکز ما روی درآمد، نتیجه واقعی تبلیغات و شناخت رفتار مشتری‌های آنلاین‌شاپه.',
  },
];

export const LandingPage: React.FC = () => {
  const location = useLocation();
  const plansConfig = usePlansConfig();
  const howItWorksRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (
      (location.hash === '#how-it-works' || location.hash === '#features') &&
      howItWorksRef.current
    ) {
      setTimeout(() => {
        howItWorksRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 0);
    } else if (location.hash === '#pricing') {
      setTimeout(() => {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
      }, 0);
    }
  }, [location]);

  useEffect(() => {
    const prevHtmlBg = document.documentElement.style.backgroundColor;
    const prevBodyBg = document.body.style.backgroundColor;
    document.documentElement.style.backgroundColor = '#f8fafc';
    document.body.style.backgroundColor = '#f8fafc';

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    const prevThemeColor = themeColorMeta?.getAttribute('content');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', '#f8fafc');
    }

    return () => {
      document.documentElement.style.backgroundColor = prevHtmlBg;
      document.body.style.backgroundColor = prevBodyBg;
      if (themeColorMeta && prevThemeColor) {
        themeColorMeta.setAttribute('content', prevThemeColor);
      }
    };
  }, []);

  const handleScrollToPreview = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('campaign-preview')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-vazir dir-rtl selection:bg-brand-500 selection:text-white overflow-x-clip overscroll-none">
      <SEO
        title="شاپیک | پول تبلیغت برگشت یا سوخت؟ گزارش واقعی تبلیغات اینستاگرامی"
        description="فروش‌های آنلاین‌شاپت رو با یه پیام تلگرامی ثبت کن و نتیجه واقعی هر تبلیغ بلاگر و استوری رو با مقایسه ۲۸ روز قبل ببین."
        canonicalPath="/"
      />

      {/* 1. Minimal Sticky Header */}
      <PublicHeader variant="landing" />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <section className="relative pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 px-4 sm:px-6 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 text-center lg:text-right space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-bold">
                <Sparkle className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                <span>ویژه آنلاین‌شاپ‌های اینستاگرامی</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 leading-[1.28] tracking-tight">
                پول تبلیغت برگشت یا سوخت؟
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-8 max-w-xl mx-auto lg:mx-0">
                فروش‌هات رو با یه پیام تلگرامی ثبت کن و نتیجه واقعی هر تبلیغ اینستاگرامی رو ببین—بدون اکسل و حسابداری پیچیده.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to="/login?mode=register"
                  data-testid="hero-primary-cta"
                  className="px-6 py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-brand-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>شروع رایگان ۱۴ روزه</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                </Link>
                <a
                  href="#campaign-preview"
                  onClick={handleScrollToPreview}
                  className="px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>دیدن نمونه گزارش تبلیغ</span>
                  <ArrowDown className="w-4 h-4 shrink-0 text-slate-500" />
                </a>
              </div>

              <p className="text-[11px] sm:text-xs font-medium text-slate-500">
                {plansConfig.free_pro_mode
                  ? `پرو رایگان ${plansConfig.free_pro_label_fa} • `
                  : ''}
                بدون نیاز به کارت بانکی • راه‌اندازی زیر ۱ دقیقه • دارای اینماد
              </p>
            </div>

            {/* Hero Visual: Realistic Campaign ROI Mockup */}
            <div className="lg:col-span-6">
              <CampaignRoiMockCard />
            </div>
          </div>
        </section>

        {/* 3. Problem → Solution Contrast */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full">
          <div className="text-center space-y-2.5 mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              چرا بعد از تبلیغ نمی‌دونی سود کردی یا نه؟
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {problemSolutions.map((item) => (
              <div
                key={item.problem}
                className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden grid grid-cols-1 md:grid-cols-2"
              >
                <div className="p-4 sm:p-5 flex items-start gap-3 bg-slate-50/70 md:border-l border-b md:border-b-0 border-slate-200/80">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold text-rose-600 mb-0.5">مشکل</span>
                    <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                      «{item.problem}»
                    </p>
                  </div>
                </div>
                <div className="p-4 sm:p-5 flex items-start gap-3 bg-white">
                  <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold text-brand-700 mb-0.5">
                      راهکار شاپیک
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                      «{item.solution}»
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 3-Step "How It Works" */}
        <section
          ref={howItWorksRef}
          id="how-it-works"
          className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto w-full scroll-mt-20"
        >
          <div className="text-center space-y-3 mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-50 border border-accent-200/80 text-accent-700 text-xs font-semibold">
              <span>چطور کار می‌کنه؟</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              توی ۳ قدم ساده، تکلیف تبلیغاتت روشنه
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-bold ${step.badgeClass}`}
                      >
                        قدم {step.number}
                      </span>
                      <Icon className="w-5 h-5 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-black text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-7">
                      {step.description}
                    </p>
                  </div>
                  {step.example}
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Core Capabilities Bento Grid */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full">
          <div className="text-center space-y-2.5 mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              امکاناتی که واقعاً به کارت میان
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className={`${cap.spanClass} rounded-3xl bg-white border border-slate-200/90 shadow-2xs p-5 sm:p-6 flex items-start gap-4`}
                >
                  <div
                    className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${cap.iconClass}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-black text-slate-900 mb-1.5">
                      {cap.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Honest Expectation Block */}
        <section className="py-6 sm:py-8 px-4 sm:px-6 max-w-4xl mx-auto w-full">
          <div className="rounded-3xl bg-slate-100/90 border border-slate-200 p-5 sm:p-6 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-sm sm:text-base font-black text-slate-900">
                شاپیک دقیقاً چه کاری نمی‌کنه؟
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-7">
                شاپیک ابزار حسابداری یا محاسبه سود خالص و بهای تمام‌شده کالا نیست. ما فقط روی یه چیز تمرکز کردیم: ثبت بی‌دردسر فروش و روشن کردن نتیجه تبلیغ‌ها و رفتار مشتری‌های آنلاین‌شاپ.
              </p>
            </div>
          </div>
        </section>

        {/* 7. Pricing Section */}
        <LandingPricingSection />

        {/* 8. Short FAQ (4 semantic accordions) */}
        <section
          aria-labelledby="faq-heading"
          className="py-12 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto w-full"
        >
          <div className="text-center space-y-2.5 mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5 text-brand-600" />
              <span>پرسش‌های پرتکرار</span>
            </div>
            <h2 id="faq-heading" className="text-xl sm:text-3xl font-black text-slate-900">
              سوالات متداول
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden"
              >
                <summary className="list-none flex items-center justify-between gap-3 px-4 sm:px-5 py-4 text-right cursor-pointer select-none hover:bg-slate-50 transition-colors [&::-webkit-details-marker]:hidden">
                  <span className="text-sm sm:text-[15px] font-bold text-slate-900 leading-relaxed">
                    {faq.q}
                  </span>
                  <ChevronDown className="w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-brand-600" />
                </summary>
                <div className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-7 border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 9. Final CTA */}
        <section className="pt-4 pb-16 sm:pb-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
          <div className="rounded-3xl bg-slate-900 text-white p-7 sm:p-11 text-center shadow-xl relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black leading-snug tracking-tight">
                قبل از تبلیغ بعدی، تکلیف تبلیغ قبلی رو روشن کن
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1">
                <Link
                  to="/login?mode=register"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-400 text-slate-950 font-black text-sm sm:text-base shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>شروع رایگان ۱۴ روزه</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                </Link>
                <a
                  href="https://t.me/ShopeekApp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-3 rounded-2xl text-sm font-semibold text-slate-200 hover:text-white transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-brand-300 shrink-0" />
                  <span>سوال داری؟ پیام بده در تلگرام (@ShopeekApp)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Existing Footer (Enamad, blog, terms, support email, @ShopeekApp) */}
      <MainFooter />
    </div>
  );
};
