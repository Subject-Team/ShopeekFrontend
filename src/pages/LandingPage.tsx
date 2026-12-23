import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileSpreadsheet,
  HelpCircle,
  Info,
  Laptop,
  MessageSquare,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkle,
  Tags,
  TrendingUp,
  Users,
  XCircle,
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
    problem: 'فروش اون روز بالا رفت، اما همشون مشتری ثابت خودت بودن',
    solution: 'مقایسه خودکار فروش با دوره مشابه و تعداد مشتریان جدید',
  },
  {
    problem: 'وقت نداری هر فروش رو از دایرکت تو اکسل یا دفتر یادداشتت وارد کنی',
    solution: 'ثبت فاکتور با یه پیام کوتاه تو تلگرام',
  },
  {
    problem: 'مشتری یه بار خرید می‌کنه، هم تو اونو فراموش می‌کنی هم اون تورو',
    solution: 'بررسی خودکار مشتری‌های وفادار و از دست رفته و تحلیل راهکار‌ها',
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
    description: 'تلگرام (هوش مصنوعی یا انتخابی) + فرم سریع وبسایت + اکسل؛ هرجا و هر لحظه',
    icon: Zap,
    iconClass: 'bg-accent-50 text-accent-600 border-accent-200/80',
    spanClass: 'md:col-span-5',
  },
  {
    title: 'داشبورد شفاف فروش',
    description:
      'درآمد، تعداد سفارش، میانگین سبد خرید، پیک روزهای هفته، ۵ محصول پرفروش، پیش‌بینی فروش فردا؛ هر چیزی که برای مدیریت و رشد نیاز داری',
    icon: BarChart3,
    iconClass: 'bg-brand-50 text-brand-600 border-brand-200/80',
    spanClass: 'md:col-span-7',
  },
  {
    title: 'شناخت مشتری‌های وفادار و برتر',
    description:
      'محاسبه مجموع خرید هر نفر، تعداد و سابقه سفارشات، تفکیک مشتری جدید و تکراری، یادداشت پیام‌ها و اطلاعات؛ دفترچه مشتریان هوشمند تو',
    icon: Users,
    iconClass: 'bg-amber-50 text-amber-700 border-amber-200/80',
    spanClass: 'md:col-span-7',
  },
  {
    title: 'دستیار و مشاور هوشمند فارسی',
    description:
      'پیشنهادهای خودکار برنامه ریزی شده بر اساس داده‌های فروش و چت مستقیم با داده‌های فاکتورها؛ سریع و حرفه ای فکر کن',
    icon: Bot,
    iconClass: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
    spanClass: 'md:col-span-5',
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: 'ثبت فروش چقدر وقت می‌گیره؟',
    a: 'فقط چند ثانیه. با یک پیام کوتاه در ربات تلگرام @Shopeek_Bot یا فرم سریع ثبت فروش تو داشبورد ثبت می‌شه، و اگر سابقه فروش داری می‌تونی کل فایل اکسل رو یکجا آپلود کنی.',
  },
  {
    q: 'برای تست ۱۴ روزه نیاز به هزینه یا مشخصات هست؟',
    a: 'خیر؛ فقط با شماره موبایل ثبت‌نام می‌کنی و همین، به همه‌ی امکانات شاپیک دسترسی داری.',
  },
  {
    q: 'می‌تونم اکسل فعلیم رو وارد کنم؟',
    a: 'بله؛ فایل اکسل یا CSV تا حجم ۱۰ مگابایت پشتیبانی می‌شه. ستون‌های فارسی به‌صورت خودکار تشخیص داده می‌شن و فاکتورهای تکراری قبل از ثبت شناسایی می‌شن.',
  },
  {
    q: 'سود خالص هر محصول رو هم حساب می‌کنه؟',
    a: 'خیر؛ شاپیک پیچیدگی‌های ثبت تک به تک قیمت‌ها، تخفیف‌ها، هزینه‌های جاری و موارد زمان‌بر رو خارج از چرخه نگه‌داشته تا رشد شما به جای راحت تر شدن سخت تر نشه.',
  },
];

type MockId = 'telegram' | 'web' | 'excel';

export const LandingPage: React.FC = () => {
  const location = useLocation();
  const plansConfig = usePlansConfig();
  const howItWorksRef = useRef<HTMLElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeMock, setActiveMock] = useState<MockId>('telegram');
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [isTourVisible, setIsTourVisible] = useState<boolean>(false);

  const telegramMockRef = useRef<HTMLDivElement>(null);
  const webMockRef = useRef<HTMLDivElement>(null);
  const excelMockRef = useRef<HTMLDivElement>(null);

  const step1Ref = useRef<HTMLDivElement>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);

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
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const tourObserver = new IntersectionObserver(
      ([entry]) => {
        setIsTourVisible(entry.isIntersecting);
      },
      { rootMargin: '-5% 0px -5% 0px', threshold: 0 }
    );
    if (howItWorksRef.current) tourObserver.observe(howItWorksRef.current);

    const stepHeights = new Map<1 | 2 | 3, number>([
      [1, 0],
      [2, 0],
      [3, 0],
    ]);

    const stepsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const step = Number(entry.target.getAttribute('data-step')) as 1 | 2 | 3;
          if (step) {
            stepHeights.set(step, entry.isIntersecting ? entry.intersectionRect.height : 0);
          }
        });

        let maxHeight = 0;
        let candidate: 1 | 2 | 3 | null = null;
        stepHeights.forEach((height, step) => {
          if (height > maxHeight) {
            maxHeight = height;
            candidate = step;
          }
        });

        if (candidate && maxHeight > 60) {
          setCurrentStep(candidate);
        }
      },
      {
        rootMargin: '-10% 0px -15% 0px',
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
      }
    );

    if (step1Ref.current) stepsObserver.observe(step1Ref.current);
    if (step2Ref.current) stepsObserver.observe(step2Ref.current);
    if (step3Ref.current) stepsObserver.observe(step3Ref.current);

    const mockHeights = new Map<MockId, number>([
      ['telegram', 0],
      ['web', 0],
      ['excel', 0],
    ]);

    const mockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-mock-id') as MockId;
          if (id) {
            mockHeights.set(id, entry.isIntersecting ? entry.intersectionRect.height : 0);
          }
        });

        let maxHeight = 0;
        let candidate: MockId | null = null;
        mockHeights.forEach((height, id) => {
          if (height > maxHeight) {
            maxHeight = height;
            candidate = id;
          }
        });

        if (candidate && maxHeight > 50) {
          setActiveMock(candidate);
        }
      },
      {
        rootMargin: '-15% 0px -20% 0px',
        threshold: [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1.0],
      }
    );

    const elements = [
      { id: 'telegram', ref: telegramMockRef },
      { id: 'web', ref: webMockRef },
      { id: 'excel', ref: excelMockRef },
    ];

    elements.forEach(({ ref }) => {
      if (ref.current) mockObserver.observe(ref.current);
    });

    return () => {
      tourObserver.disconnect();
      stepsObserver.disconnect();
      mockObserver.disconnect();
    };
  }, []);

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

  const scrollToMock = (mockId: MockId) => {
    setActiveMock(mockId);
    const targetMap = {
      telegram: telegramMockRef.current,
      web: webMockRef.current,
      excel: excelMockRef.current,
    };
    targetMap[mockId]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-vazir dir-rtl selection:bg-brand-500 selection:text-white overflow-x-clip overscroll-none">
      <SEO
        title="شاپیک | پول تبلیغت برگشت یا سوخت؟ گزارش واقعی تبلیغات اینستاگرامی"
        description="فروش‌های آنلاین‌شاپت رو با یه پیام تلگرامی ثبت کن و نتیجه واقعی هر تبلیغ بلاگر و استوری رو با مقایسه ۲۸ روز قبل ببین."
        canonicalPath="/"
      />

      {/* Full Public Header (restored nav links, dashboard link, scroll shrink, floating mobile bar) */}
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-10 sm:py-14 lg:py-20 px-4 sm:px-6 max-w-6xl mx-auto w-full">
          {/* Ambient Light Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 max-w-4xl h-72 bg-gradient-to-r from-brand-500/15 via-indigo-500/15 to-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 text-center lg:text-right space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/90 text-brand-700 text-xs font-bold shadow-2xs">
                <Sparkle className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                <span>ویژه آنلاین‌شاپ‌های اینستاگرامی</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 leading-[1.28] tracking-tight">
                پول تبلیغت برگشت یا سوخت؟
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-8 max-w-xl mx-auto lg:mx-0">
                فروشت رو با یه پیام تو تلگرام ثبت کن و نتیجه واقعی هر استراتژی و تبلیغت رو ببین، بدون بلد بودن اکسل و حسابداری پیچیده.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to="/login?mode=register"
                  data-testid="hero-primary-cta"
                  className="hover:translate-y-0.5 lg:w-80 px-6 py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all flex items-center justify-center gap-2"
                >
                  <Rocket className="w-4 h-4 shrink-0" />
                  <span>شروع رایگان، ۱۴ روز آزمایشی</span>
                </Link>
                <a
                  href="#campaign-preview"
                  onClick={handleScrollToPreview}
                  className="lg:hidden px-5 py-3.5 rounded-2xl bg-white shadow-sm hover:shadow-brand-600/15 hover:border-brand-400 border border-slate-200 text-slate-700 font-bold text-sm sm:text-base hover:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>نمونه گزارش تبلیغ</span>
                </a>
              </div>

              <p className="text-[11px] sm:text-xs font-medium text-slate-500">
                {plansConfig.free_pro_mode
                  ? `پرو رایگان ${plansConfig.free_pro_label_fa} • `
                  : ''}
                بدون نیاز به کارت بانکی • راه‌اندازی زیر یک دقیقه • دارای اینماد
              </p>
            </div>

            {/* Hero Visual: Realistic Campaign ROI Mockup */}
            <div className="lg:col-span-6">
              <CampaignRoiMockCard />
            </div>
          </div>
        </section>

        {/* Problem → Solution Contrast */}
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
                className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-300 overflow-hidden grid grid-cols-1 md:grid-cols-2"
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
                      {item.solution}!
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive 3-Step Alternating Zigzag Timeline */}
        <section
          ref={howItWorksRef}
          id="how-it-works"
          className="pt-8 pb-16 md:pb-24 px-4 sm:px-6 max-w-6xl mx-auto w-full scroll-mt-20"
        >
          {/* Section Header */}
          <div className="text-center space-y-3 mb-14 md:mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
              <Sparkle className="w-3.5 h-3.5 text-indigo-600" />
              <span>چطور کار می‌کنه؟</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              توی ۳ قدم ساده، تکلیف همه چیز روشنه
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              بدون هیچ پیش‌نیاز فنی یا فرآیند پیچیده، از ثبت فاکتور تا روشن شدن نتیجه تبلیغات و پیشنهادهای هوشمند را تجربه کنید.
            </p>
          </div>

          {/* Step-by-Step Zigzag Rows */}
          <div className="space-y-16 md:space-y-24 px-2 sm:px-6 md:px-10 lg:px-8">
            {/* STEP 1: Data Ingestion (Text Right, Mockups Left) */}
            <div
              ref={step1Ref}
              data-step="1"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch scroll-mt-24"
            >
              {/* Sticky text column */}
              <div className="relative">
                <div className="space-y-5 text-right lg:sticky lg:top-28">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
                    <span>قدم اول</span>
                    <span className="text-indigo-300">•</span>
                    <span>ثبت فوق‌العاده آسان فروش‌ها</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 leading-snug">
                    هر فروش رو وارد کن
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    با یه پیام کوتاه تو ربات تلگرام{' '}
                    <a
                      href="https://t.me/Shopeek_Bot"
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="font-bold text-accent-600 hover:underline inline-block"
                    >
                      @Shopeek_Bot
                    </a>
                    ، ثبت مستقیم تو داشبورد وبسایت، یا آپلود هفتگی اکسلی که الان داری. راحتی و سرعت این راه باعث میشه واقعاً هر روز ثبت کنی!
                  </p>

                  {/* 4 Interactive Method Selector Buttons */}
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      onClick={() => scrollToMock('telegram')}
                      className={`w-full text-right p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3 cursor-pointer bg-white border-slate-200/80 shadow-2xs hover:border-slate-300 hover:bg-slate-50/50 ${
                        activeMock === 'telegram'
                          ? 'lg:bg-gradient-to-l lg:from-sky-50/90 lg:via-sky-50/30 lg:to-white lg:border-sky-400 lg:shadow-md lg:shadow-sky-500/10 lg:ring-2 lg:ring-sky-300/60 lg:scale-[1.01] lg:opacity-100'
                          : 'lg:opacity-80 lg:hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors bg-sky-50 text-sky-600 border border-sky-200 ${
                          activeMock === 'telegram'
                            ? 'lg:bg-sky-500 lg:text-white lg:shadow-sm lg:shadow-sky-500/25'
                            : ''
                        }`}
                      >
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          ۱. ربات هوشمند تلگرام (ثبت با یه پیام)
                        </h4>
                        <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mt-1">
                          مثلاً «۱ میلیون کفش ورزشی امیر نوری» — هوش مصنوعی فاکتور رو درجا ثبت می‌کنه.
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToMock('web')}
                      className={`w-full text-right p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3 cursor-pointer bg-white border-slate-200/80 shadow-2xs hover:border-slate-300 hover:bg-slate-50/50 ${
                        activeMock === 'web'
                          ? 'lg:bg-gradient-to-l lg:from-brand-50/90 lg:via-brand-50/30 lg:to-white lg:border-brand-400 lg:shadow-md lg:shadow-brand-500/10 lg:ring-2 lg:ring-brand-300/60 lg:scale-[1.01] lg:opacity-100'
                          : 'lg:opacity-80 lg:hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors bg-brand-50 text-brand-600 border border-brand-200 ${
                          activeMock === 'web'
                            ? 'lg:bg-brand-600 lg:text-white lg:shadow-sm lg:shadow-brand-500/25'
                            : ''
                        }`}
                      >
                        <Laptop className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          ۲. ثبت مستقیم در سایت (کامپیوتر و لپ‌تاپ)
                        </h4>
                        <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mt-1">
                          ورود سریع فاکتور از تمام مرورگرها با جستجوی هوشمند مشتری و تاریخ شمسی.
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToMock('web')}
                      className={`w-full text-right p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3 cursor-pointer bg-white border-slate-200/80 shadow-2xs hover:border-slate-300 hover:bg-slate-50/50 ${
                        activeMock === 'web'
                          ? 'lg:bg-gradient-to-l lg:from-indigo-50/90 lg:via-indigo-50/30 lg:to-white lg:border-indigo-400 lg:shadow-md lg:shadow-indigo-500/10 lg:ring-2 lg:ring-indigo-300/60 lg:scale-[1.01] lg:opacity-100'
                          : 'lg:opacity-80 lg:hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors bg-indigo-50 text-indigo-600 border border-indigo-200 ${
                          activeMock === 'web'
                            ? 'lg:bg-indigo-600 lg:text-white lg:shadow-sm lg:shadow-indigo-500/25'
                            : ''
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          ۳. گوشی موبایل (وب‌اپ پیشرفته PWA)
                        </h4>
                        <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mt-1">
                          بدون نیاز به نصب برنامه‌های سنگین؛ ثبت آنی فاکتور در چند ثانیه از روی موبایل.
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToMock('excel')}
                      className={`w-full text-right p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3 cursor-pointer bg-white border-slate-200/80 shadow-2xs hover:border-slate-300 hover:bg-slate-50/50 ${
                        activeMock === 'excel'
                          ? 'lg:bg-gradient-to-l lg:from-emerald-50/90 lg:via-emerald-50/30 lg:to-white lg:border-emerald-400 lg:shadow-md lg:shadow-emerald-500/10 lg:ring-2 lg:ring-emerald-300/60 lg:scale-[1.01] lg:opacity-100'
                          : 'lg:opacity-80 lg:hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors bg-emerald-50 text-emerald-600 border border-emerald-200 ${
                          activeMock === 'excel'
                            ? 'lg:bg-emerald-600 lg:text-white lg:shadow-sm lg:shadow-emerald-500/25'
                            : ''
                        }`}
                      >
                        <FileSpreadsheet className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          ۴. بارگذاری فایل اکسل و CSV (تا ۱۰ مگابایت)
                        </h4>
                        <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mt-1">
                          تشخیص خودکار ستون‌های فارسی و شناسایی هوشمند فاکتورهای تکراری قبل از ثبت.
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Left side: Stack of 3 realistic mockups */}
              <div className="space-y-5">
                {/* Mockup 1: Telegram Bot Chat */}
                <div
                  ref={telegramMockRef}
                  data-mock-id="telegram"
                  className={`rounded-3xl bg-white p-5 sm:p-6 transition-all duration-300 relative space-y-3.5 scroll-mt-28 ${
                    activeMock === 'telegram'
                      ? 'border-2 border-sky-400 ring-4 ring-sky-100/80 shadow-2xl shadow-sky-500/15 scale-[1.01]'
                      : 'border border-slate-200/90 shadow-md opacity-75 hover:opacity-100 hover:border-sky-300 hover:ring-4 hover:ring-sky-50 hover:shadow-xl scale-100'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="relative">
                        <div className="w-9 h-9 rounded-full bg-sky-500 text-white flex items-center justify-center shadow-sm">
                          <Bot className="w-5 h-5" />
                        </div>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white absolute bottom-0 right-0" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <span>ربات تلگرام شاپیک</span>
                          <span
                            dir="ltr"
                            className="text-[10px] bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded font-semibold border border-sky-100"
                          >
                            @Shopeek_Bot
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">همیشه آنلاین • ثبت سریع با زبان محاوره‌ای</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 sm:p-4 rounded-2xl bg-sky-50/50 border border-sky-100/80 space-y-3">
                    <div className="text-center">
                      <span className="text-[10px] bg-white/90 text-slate-500 px-2.5 py-0.5 rounded-full border border-slate-200/60 shadow-2xs">
                        امروز • ۲۰ آبان
                      </span>
                    </div>

                    <div className="flex justify-start">
                      <div className="bg-sky-500 text-white text-xs px-3.5 py-2.5 rounded-2xl rounded-tr-xs max-w-[85%] shadow-sm space-y-0.5">
                        <p className="leading-relaxed">۱ میلیون کفش ورزشی امیر نوری</p>
                        <div className="text-[9px] text-sky-100 text-left">۱۴:۲۵</div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="bg-white text-slate-800 text-xs p-3.5 rounded-2xl rounded-tl-xs max-w-[92%] border border-slate-200 shadow-sm space-y-2">
                        <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>فاکتور با موفقیت در سیستم ثبت شد!</span>
                        </div>
                        <div className="text-[11px] text-slate-600 space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          <div className="flex justify-between">
                            <span className="text-slate-400">مشتری:</span>
                            <strong className="text-slate-900">امیر نوری</strong>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">مبلغ نهایی:</span>
                            <strong className="text-emerald-700">۱٬۰۰۰٬۰۰۰ تومان</strong>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">شماره فاکتور:</span>
                            <span className="font-mono text-slate-700 text-[10px]">#SHP-4082</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mockup 2: Direct Web / Mobile Invoice Entry */}
                <div
                  ref={webMockRef}
                  data-mock-id="web"
                  className={`rounded-3xl bg-white p-5 sm:p-6 transition-all duration-300 relative space-y-3.5 scroll-mt-28 ${
                    activeMock === 'web'
                      ? 'border-2 border-brand-400 ring-4 ring-brand-100/80 shadow-2xl shadow-brand-500/15 scale-[1.01]'
                      : 'border border-slate-200/90 shadow-md opacity-75 hover:opacity-100 hover:border-brand-300 hover:ring-4 hover:ring-brand-50 hover:shadow-xl scale-100'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white flex items-center justify-center shadow-sm">
                        <MonitorSmartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">ثبت مستقیم فاکتور (وب‌سایت و موبایل)</div>
                        <div className="text-[10px] text-slate-400">پنل سریع برای کامپیوتر فروشگاه و گوشی همراه</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                        <span className="text-slate-400 text-[10px] block mb-0.5">نام یا شماره مشتری:</span>
                        <strong className="text-slate-900 font-bold">امیر نوری (۰۹۱۲۳۴۵...)</strong>
                      </div>
                      <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                        <span className="text-slate-400 text-[10px] block mb-0.5">تاریخ فاکتور:</span>
                        <strong className="text-slate-800 font-bold">۲۰ آبان ۱۴۰۵ (امروز)</strong>
                      </div>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between text-[11px]">
                      <div>
                        <span className="text-slate-400 text-[10px] block">شرح کالا / خدمات:</span>
                        <span className="font-semibold text-slate-800">کفش ورزشی مردانه</span>
                      </div>
                      <div className="text-left">
                        <span className="text-slate-400 text-[10px] block">مبلغ کل:</span>
                        <strong className="text-emerald-700 font-bold text-xs">۱٬۰۰۰٬۰۰۰ تومان</strong>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] bg-emerald-50 border border-emerald-200/80 p-2.5 rounded-xl text-emerald-800 font-semibold">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        فاکتور با موفقیت در سیستم ثبت شد
                      </span>
                      <span className="text-[10px] bg-white px-2 py-0.5 rounded-md text-emerald-700 font-bold border border-emerald-200">
                        تأیید شد
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mockup 3: Bulk Excel & CSV Dropzone */}
                <div
                  ref={excelMockRef}
                  data-mock-id="excel"
                  className={`rounded-3xl bg-white p-5 sm:p-6 transition-all duration-300 relative space-y-3.5 scroll-mt-28 ${
                    activeMock === 'excel'
                      ? 'border-2 border-emerald-400 ring-4 ring-emerald-100/80 shadow-2xl shadow-emerald-500/15 scale-[1.01]'
                      : 'border border-slate-200/90 shadow-md opacity-75 hover:opacity-100 hover:border-emerald-300 hover:ring-4 hover:ring-emerald-50 hover:shadow-xl scale-100'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-sm">
                        <FileSpreadsheet className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">بارگذاری دسته‌ای فایل‌های اکسل و CSV</div>
                        <div className="text-[10px] text-slate-400">تا ۱۰ مگابایت • تشخیص خودکار ستون‌های فارسی</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                    <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
                      <div className="flex items-center gap-2.5">
                        <FileSpreadsheet className="w-5 h-5 text-emerald-600 shrink-0" />
                        <div>
                          <div className="text-xs font-bold text-slate-800">فاکتورهای_فروش_آبان.xlsx</div>
                          <div className="text-[10px] text-slate-400">حجم: ۱٫۲ مگابایت • ۴۲۰ ردیف تراکنش</div>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        آماده تحلیل
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 bg-white/70 p-2 rounded-xl border border-slate-200/60 flex items-center justify-between">
                      <span>انطباق خودکار ستون‌ها: خریدار، مبلغ، تاریخ شمسی</span>
                      <span className="text-emerald-700 font-semibold">تشخیص تکراری</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 2: Campaigns & Live Dashboard (Mockup Right, Text Left on desktop) */}
            <div
              ref={step2Ref}
              data-step="2"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center scroll-mt-24"
            >
              <div className="space-y-5 text-right lg:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <span>قدم دوم</span>
                  <span className="text-emerald-300">•</span>
                  <span>ثبت کمپین و داشبورد شفاف</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 leading-snug">
                  کمپین‌ها و تبلیغاتت رو ثبت کن
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  هر تبلیغ رو با هزینه وارد کن و مدت تاثیرش رو ببین. شاپیک فروش بعد از کمپین رو کنار میانگین ۲۸ روز قبل می‌ذاره تا همون لحظه تکلیفت روشن بشه.
                </p>
                <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>مقایسه خودکار فروش بعد از استوری یا بلاگر با میانگین ۲۸ روز قبل</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>نمودار روند روزانه، تعداد سفارش، میانگین سبد خرید و بهترین روزهای فروش</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>تفکیک مشتری جدید و تکراری و پرونده کامل هر خریدار</span>
                  </li>
                </ul>
              </div>

              {/* Mockup: Dashboard & Campaign Preview */}
              <div
                className={`rounded-3xl bg-white p-5 sm:p-6 space-y-4 lg:order-1 transition-all duration-300 group ${
                  currentStep === 2
                    ? 'border-2 border-emerald-400 ring-4 ring-emerald-100/80 shadow-2xl shadow-emerald-500/15 scale-[1.01]'
                    : 'border border-slate-200/90 shadow-md opacity-75 hover:opacity-100 hover:border-emerald-300 hover:ring-4 hover:ring-emerald-50 hover:shadow-xl scale-100'
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-800">نمونه داشبورد و کمپین</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">آبان ۱۴۰۵ (تقویم شمسی)</span>
                </div>

                {/* Campaign Strip */}
                <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="block font-bold text-slate-900">استوری بلاگر - کمپین پاییزی</span>
                    <span className="text-[10px] text-slate-500">هزینه: ۲ میلیون تومان • ۲۰ آبان</span>
                  </div>
                  <span className="shrink-0 font-black text-emerald-700 bg-white border border-emerald-200 rounded-xl px-2.5 py-1">
                    نرخ بازگشت ۳٫۸×
                  </span>
                </div>

                {/* 3 mini KPI boxes */}
                <div className="grid grid-cols-3 gap-2.5 text-right">
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-50/40 hover:shadow-xs">
                    <div className="text-[10px] text-slate-500 mb-0.5">فروش کل</div>
                    <div className="text-xs sm:text-sm font-black text-slate-900">۱۲۸٫۵ م</div>
                    <div className="text-[9px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-0.5">
                      <TrendingUp className="w-2.5 h-2.5" />
                      <span>+۱۴٫۵٪</span>
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-50/40 hover:shadow-xs">
                    <div className="text-[10px] text-slate-500 mb-0.5">مشتری جدید</div>
                    <div className="text-xs sm:text-sm font-black text-slate-900">۱۶ نفر</div>
                    <div className="text-[9px] text-indigo-600 font-semibold mt-0.5">جذب: ۱۲۵ هزار</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-50/40 hover:shadow-xs">
                    <div className="text-[10px] text-slate-500 mb-0.5">میانگین سبد</div>
                    <div className="text-xs sm:text-sm font-black text-slate-900">۴۷۵ هزار</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">۱۴ روز گذشته</div>
                  </div>
                </div>

                {/* Mini Trend Bar Visualization */}
                <div className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 transition-all duration-200 hover:border-emerald-300/80 hover:bg-slate-50 hover:shadow-xs">
                  <div className="flex items-center justify-between text-[11px] mb-2 font-bold text-slate-700">
                    <span>روند درآمد ۷ روز اخیر</span>
                    <span className="text-emerald-600 text-[10px]">بیشترین فروش: سه‌شنبه</span>
                  </div>
                  <div className="flex items-end gap-2 h-14 pt-2 px-1">
                    <div className="flex-1 bg-brand-200 rounded-t h-[40%] transition-all duration-300 group-hover:h-[42%]" title="شنبه" />
                    <div className="flex-1 bg-brand-200 rounded-t h-[55%]" title="یکشنبه" />
                    <div className="flex-1 bg-brand-200 rounded-t h-[50%]" title="دوشنبه" />
                    <div className="flex-1 bg-brand-600 rounded-t h-[95%]" title="سه‌شنبه" />
                    <div className="flex-1 bg-brand-300 rounded-t h-[65%]" title="چهارشنبه" />
                    <div className="flex-1 bg-brand-400 rounded-t h-[75%]" title="پنج‌شنبه" />
                    <div className="flex-1 bg-brand-200 rounded-t h-[35%]" title="جمعه" />
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400 mt-1 px-0.5">
                    <span>ش</span>
                    <span>ی</span>
                    <span>د</span>
                    <span className="text-brand-600 font-bold">س</span>
                    <span>چ</span>
                    <span>پ</span>
                    <span>ج</span>
                  </div>
                </div>

                {/* Loyalty Highlight */}
                <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-100 flex items-center justify-between text-xs transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-100/70 hover:shadow-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                      م
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-[11px] block">مریم صادقی (مشتری وفادار)</span>
                      <span className="text-[10px] text-slate-500">۵ خرید موفق این ماه</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-black text-emerald-800">۲٬۳۰۰٬۰۰۰ تومان</span>
                </div>
              </div>
            </div>

            {/* STEP 3: Real Results & AI Advisor (Text Right, Mockup Left) */}
            <div
              ref={step3Ref}
              data-step="3"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center scroll-mt-24"
            >
              <div className="space-y-5 text-right">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold">
                  <span>قدم سوم</span>
                  <span className="text-purple-300">•</span>
                  <span>نتیجه واقعی و مشاور هوشمند</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 leading-snug">
                  نتیجه واقعی رو ببین
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  نرخ بازگشت (ROAS)، تعداد مشتری جدید، هزینه جذب هر مشتری (CAC)، و مقایسه با ۲۸ روز قبل. به‌علاوه، مشاور هوش مصنوعی شاپیک از روی همین فاکتورها بهت پیشنهاد عملی می‌ده.
                </p>
                <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>توصیه‌های کاربردی به زبان فارسی ساده و بدون اصطلاحات پیچیده</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>پیش‌بینی هوشمند فروش روزهای آینده بر اساس روند واقعی فروشگاه</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>گفتگوی مستقیم با داده‌های فاکتورها برای تصمیم‌گیری سریع قبل از تبلیغ بعدی</span>
                  </li>
                </ul>
              </div>

              {/* Mockup: AI Advisory & Chat Snippet */}
              <div
                className={`rounded-3xl bg-white p-5 sm:p-6 space-y-4 transition-all duration-300 group ${
                  currentStep === 3
                    ? 'border-2 border-purple-400 ring-4 ring-purple-100/80 shadow-2xl shadow-purple-500/15 scale-[1.01]'
                    : 'border border-slate-200/90 shadow-md opacity-75 hover:opacity-100 hover:border-purple-300 hover:ring-4 hover:ring-purple-50 hover:shadow-xl scale-100'
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white flex items-center justify-center">
                      <Sparkle className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-900">مشاور هوش مصنوعی شاپیک</span>
                  </div>
                  <span className="text-[10px] text-slate-400">نمونه تحلیل</span>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50/80 to-purple-50/60 border border-indigo-100/90 space-y-2 transition-all duration-200 hover:border-indigo-300 hover:shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-950">
                    <Sparkle className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>پیشنهاد هوشمند سیستم:</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    کمپین پاییزی روز سه‌شنبه بیشترین جذب مشتری جدید (۱۶ نفر) رو داشته و هزینه جذب هر مشتری ۱۲۵ هزار تومان بوده. پیشنهاد می‌شه تبلیغ بعدی رو هم تو همین بازه زمانی تست کنی.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 transition-all duration-200 hover:border-indigo-300/80 hover:shadow-xs">
                  <div className="text-[10px] font-bold text-slate-500 mb-1">گفتگوی مستقیم با داده‌های فروش:</div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 text-xs text-slate-800 shadow-2xs transition-colors duration-150 hover:border-brand-200">
                    <span className="text-brand-600 font-bold block text-[11px] mb-0.5">پرسش شما:</span>
                    <span>کدوم مشتری‌ها بیش از ۳۰ روزه سفارشی ثبت نکردن؟</span>
                  </div>
                  <div className="bg-brand-50/80 p-2.5 rounded-xl border border-brand-100 text-xs text-slate-800 space-y-1 transition-colors duration-150 hover:border-brand-200">
                    <span className="text-indigo-900 font-bold block text-[11px]">پاسخ شاپیک:</span>
                    <p className="text-slate-700 text-[11px] leading-relaxed">
                      ۱۲ مشتری وفادار بیش از ۳۰ روزه خرید نداشتن؛ اسامیشون و تاریخ آخرین سفارش‌شون رو آماده کردم تا اگر خواستی باهاشون در تماس باشی.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mid-Page Action Block */}
          <div className="mt-16 md:mt-24 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                آماده‌ای قبل از تبلیغ بعدی، آمار فروشگاهت شفاف بشه؟
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                همین حالا بدون نیاز به کارت بانکی، با ۱۴ روز اشتراک رایگان به شاپیک بپیوند.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  to="/login?mode=register"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-brand-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  <span>شروع رایگان ۱۴ روزه</span>
                </Link>
                <Link
                  to="/plans"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <Tags className="w-4 h-4 text-brand-300" />
                  <span>مشاهده طرح‌ها</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities Bento Grid */}
        <section className="py-10 sm:py-14 px-4 sm:px-6 max-w-5xl mx-auto w-full">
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
                  className={`${cap.spanClass} rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-brand-200 hover:-translate-y-0.5 transition-all duration-300 p-5 sm:p-6 flex items-start gap-4`}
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

        {/* Honest Expectation Block */}
        <section className="py-6 sm:py-8 px-4 sm:px-6 max-w-4xl mx-auto w-full">
          <div className="rounded-3xl bg-slate-100/90 border border-slate-200 p-5 sm:p-6 flex items-start gap-3.5 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-sm sm:text-base font-black text-slate-900">
                ما یه اپلیکیشن حسابداری پیچیده نیستیم!
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-7">
                شاپیک ابزار حسابداری پیچیده یا محاسبه سود خالص و بهای تمام‌شده کالا نیست؛ تمرکز ما ارائه راه حل‌های موثر و ساده برای رشد آنلاین‌شاپ شماست، بدون نیاز به یادگرفتن کار با برنامه‌های پیچیده.
              </p>
            </div>
          </div>
        </section>

        {/* Trust Banner */}
        <section className="py-8 px-4 sm:px-6 max-w-5xl mx-auto w-full">
          <div className="rounded-2xl bg-slate-100/90 border border-slate-200/90 p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center justify-center gap-1.5 p-2">
              <Sparkle className="w-5 h-5 text-brand-600" />
              <span className="text-xs font-bold text-slate-800">۱۴ روز استفاده رایگان آزمایشی</span>
              <span className="text-[10px] text-slate-500">دسترسی کامل به تمام امکانات</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1.5 p-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span className="text-xs font-bold text-slate-800">بدون نیاز به کارت بانکی</span>
              <span className="text-[10px] text-slate-500">شروع کاملاً بدون ریسک</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1.5 p-2">
              <Clock className="w-5 h-5 text-indigo-600" />
              <span className="text-xs font-bold text-slate-800">فعال‌سازی فوری در ۱ دقیقه</span>
              <span className="text-[10px] text-slate-500">ثبت‌نام سریع با پیامک</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1.5 p-2">
              <ShieldCheck className="w-5 h-5 text-cyan-600" />
              <span className="text-xs font-bold text-slate-800">امنیت و رمزنگاری کامل</span>
              <span className="text-[10px] text-slate-500">تفکیک کامل اطلاعات کسب‌وکار</span>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <LandingPricingSection />

        {/* FAQ Section — smooth animated accordion */}
        <section
          aria-labelledby="faq-heading"
          className="pt-8 pb-6 px-4 sm:px-6 max-w-3xl mx-auto w-full"
        >
          <div className="text-center space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-[11px] sm:text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5 text-brand-600" />
              <span>پرسش‌های پرتکرار</span>
            </div>
            <h2 id="faq-heading" className="text-xl md:text-3xl font-black text-slate-900">
              سوالات متداول
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className={`w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 text-right cursor-pointer transition-colors ${isOpen ? '' : 'hover:bg-slate-50'}`}
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-slate-900 leading-relaxed">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-600' : ''}`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-7">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-14 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black leading-snug tracking-tight">
                قبل از تبلیغ بعدی، تکلیف تبلیغ قبلی رو روشن کن
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <Link
                  to="/login?mode=register"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-brand-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <span>شروع رایگان ۱۴ روزه</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                </Link>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-brand-300 shrink-0" />
                  <span>تماس با پشتیبانی</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating 3-Step Navigation Indicator on the right edge */}
      <aside
        className={`fixed right-2 sm:right-3 top-1/2 -translate-y-1/2 z-40 transition-all duration-300 select-none ${
          isTourVisible
            ? 'opacity-100 translate-x-0 pointer-events-auto'
            : 'opacity-0 translate-x-3 pointer-events-none'
        }`}
        aria-label="راهنمای گام‌های شاپیک"
      >
        <div className="w-5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-md shadow-slate-900/5 flex flex-col items-center gap-1.5">
          {/* STEP 1 - DESKTOP */}
          <button
            type="button"
            onClick={() => {
              setCurrentStep(1);
              step1Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="hidden lg:flex group relative items-center justify-center w-4 h-4 rounded-full cursor-pointer focus:outline-none"
            aria-label="رفتن به قدم اول: ورود فروش‌ها"
          >
            <span
              className={`block rounded-full transition-all duration-200 ${
                currentStep === 1
                  ? 'w-2 h-2 bg-indigo-600 ring-2 ring-indigo-200 ring-offset-1 scale-110'
                  : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
            <span className="absolute right-full mr-2 px-2 py-0.5 rounded-md bg-slate-900/90 text-white text-[10px] font-medium whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              قدم اول: ثبت فروش
            </span>
          </button>

          {/* STEP 1 - MOBILE */}
          <div className="lg:hidden flex flex-col items-center">
            {currentStep === 1 ? (
              <div className="flex flex-col items-center gap-1 transition-all duration-200">
                <button
                  type="button"
                  onClick={() => scrollToMock('telegram')}
                  className="group relative flex items-center justify-center w-4 h-4 rounded-full cursor-pointer focus:outline-none"
                  aria-label="قدم اول: ربات تلگرام"
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      activeMock === 'telegram'
                        ? 'w-2 h-2 bg-sky-500 ring-2 ring-sky-300 ring-offset-0.5 scale-110'
                        : 'w-1.5 h-1.5 bg-sky-300 hover:bg-sky-400'
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToMock('web')}
                  className="group relative flex items-center justify-center w-4 h-4 rounded-full cursor-pointer focus:outline-none"
                  aria-label="قدم اول: وب و موبایل"
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      activeMock === 'web'
                        ? 'w-2 h-2 bg-brand-600 ring-2 ring-brand-300 ring-offset-0.5 scale-110'
                        : 'w-1.5 h-1.5 bg-brand-300 hover:bg-brand-400'
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToMock('excel')}
                  className="group relative flex items-center justify-center w-4 h-4 rounded-full cursor-pointer focus:outline-none"
                  aria-label="قدم اول: اکسل و CSV"
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      activeMock === 'excel'
                        ? 'w-2 h-2 bg-emerald-500 ring-2 ring-emerald-300 ring-offset-0.5 scale-110'
                        : 'w-1.5 h-1.5 bg-emerald-300 hover:bg-emerald-400'
                    }`}
                  />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setCurrentStep(1);
                  step1Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="group relative flex items-center justify-center w-4 h-4 rounded-full cursor-pointer focus:outline-none"
                aria-label="رفتن به قدم اول: ثبت فروش"
              >
                <span className="block w-1.5 h-1.5 rounded-full bg-slate-300 hover:bg-slate-400 transition-all duration-200" />
              </button>
            )}
          </div>

          {/* STEP 2 */}
          <button
            type="button"
            onClick={() => {
              setCurrentStep(2);
              step2Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="group relative flex items-center justify-center w-4 h-4 rounded-full cursor-pointer focus:outline-none"
            aria-label="رفتن به قدم دوم: کمپین و داشبورد"
          >
            <span
              className={`block rounded-full transition-all duration-200 ${
                currentStep === 2
                  ? 'w-2 h-2 bg-emerald-500 ring-2 ring-emerald-200 ring-offset-1 scale-110'
                  : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
            <span className="absolute right-full mr-2 px-2 py-0.5 rounded-md bg-slate-900/90 text-white text-[10px] font-medium whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              قدم دوم: کمپین و داشبورد
            </span>
          </button>

          {/* STEP 3 */}
          <button
            type="button"
            onClick={() => {
              setCurrentStep(3);
              step3Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="group relative flex items-center justify-center w-4 h-4 rounded-full cursor-pointer focus:outline-none"
            aria-label="رفتن به قدم سوم: نتیجه واقعی"
          >
            <span
              className={`block rounded-full transition-all duration-200 ${
                currentStep === 3
                  ? 'w-2 h-2 bg-purple-600 ring-2 ring-purple-200 ring-offset-1 scale-110'
                  : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
            <span className="absolute right-full mr-2 px-2 py-0.5 rounded-md bg-slate-900/90 text-white text-[10px] font-medium whitespace-nowrap shadow-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
              قدم سوم: نتیجه واقعی
            </span>
          </button>
        </div>
      </aside>

      {/* Main Footer */}
      <MainFooter />
    </div>
  );
};
