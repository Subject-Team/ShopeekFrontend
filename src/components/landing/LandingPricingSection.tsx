import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft, MessageSquare, Sparkle } from 'lucide-react';
import { fetchPublicPlans } from '../../services/api';
import { DEMO_PUBLIC_PLANS } from '../../config/demoPublicPlans';
import { planLabel } from '../../config/plansDisplay';
import { usePlansConfig } from '../../hooks/usePlansConfig';
import type { PublicPlan } from '../../types';
import { formatTomaan, toGroupedPersianDigits, toPersianDigits } from '../../utils/persian';

const DEMO_MODE = import.meta.env.VITE_DEMO === 'true';

function getFeatureLimit(plan: PublicPlan, key: string): number | null | undefined {
  const feature = plan.features.find((f) => f.feature_key === key);
  if (!feature || !feature.enabled) return undefined;
  return feature.limit_value;
}

export const LandingPricingSection: React.FC = () => {
  const plansConfig = usePlansConfig();
  const [plans, setPlans] = useState<PublicPlan[]>(DEMO_PUBLIC_PLANS);
  const [selectedMonths, setSelectedMonths] = useState<number>(3);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (DEMO_MODE) return;
      try {
        const data = await fetchPublicPlans();
        if (active && data.length > 0) {
          setPlans(data);
        }
      } catch {
        // Keep DEMO_PUBLIC_PLANS fallback silently when API is unreachable
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const sortedPlans = [...plans].sort((a, b) => a.sort_order - b.sort_order);
  const durations = Array.from(
    new Set(sortedPlans.flatMap((p) => p.prices.map((pr) => pr.duration_months)))
  ).sort((a, b) => a - b);

  const activeDuration = durations.includes(selectedMonths)
    ? selectedMonths
    : (durations[0] ?? 1);

  return (
    <section
      id="pricing"
      className="py-14 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full scroll-mt-20"
    >
      <div className="text-center space-y-3 mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-semibold">
          <Sparkle className="w-3.5 h-3.5 text-brand-600 shrink-0" />
          <span>تعرفه‌ها</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
          ۱۴ روز تست رایگان کامل، بعد انتخاب پلن
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
          بدون تاخیر شروع کن؛ بعد از دوره تست، هر پلنی که به اندازه فروشت می‌خوره رو انتخاب کن.
        </p>

        {plansConfig.free_pro_mode && (
          <div className="mx-auto mt-3 inline-flex items-center gap-2 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-bold text-brand-800">
            <Sparkle className="w-3.5 h-3.5 text-brand-600 shrink-0" />
            <span>
              پیشنهاد ویژه: اشتراک پرو رایگان {plansConfig.free_pro_label_fa}
            </span>
          </div>
        )}
      </div>

      {/* Billing Duration Toggle */}
      {durations.length > 1 && (
        <div className="flex justify-center mb-8">
          <div
            role="group"
            aria-label="مدت اشتراک"
            className="inline-flex items-center p-1 rounded-2xl bg-slate-200/70 border border-slate-200"
          >
            {durations.map((months) => {
              const isSelected = activeDuration === months;
              return (
                <button
                  key={months}
                  type="button"
                  onClick={() => setSelectedMonths(months)}
                  aria-pressed={isSelected}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {toPersianDigits(months)} ماهه
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
        {sortedPlans.map((plan) => {
          const isPro = plan.key === 'pro';
          const selectedPrice =
            plan.prices.find((pr) => pr.duration_months === activeDuration) ??
            plan.prices[plan.prices.length - 1] ??
            plan.prices[0];

          const monthlyPrice = selectedPrice
            ? Math.round(selectedPrice.price_toman / selectedPrice.duration_months)
            : null;

          const dailyLimit = getFeatureLimit(plan, 'invoice_daily_limit');
          const monthlyLimit = getFeatureLimit(plan, 'invoice_monthly_limit');
          const telegramLimit = getFeatureLimit(plan, 'telegram_accounts');
          const aiLimit = getFeatureLimit(plan, 'daily_ai_run_limit');
          const hasScheduling = Boolean(getFeatureLimit(plan, 'advisory_scheduling') !== undefined);

          return (
            <div
              key={plan.key}
              className={`relative overflow-hidden rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 ${
                isPro
                  ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-900/80 shadow-2xl shadow-indigo-950/20'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-lg hover:border-brand-200'
              }`}
            >
              {isPro && (
                <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-brand-500/20 blur-3xl pointer-events-none" />
              )}
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-xl font-black">
                    {plan.name_fa || planLabel(plan.key)}
                  </h3>
                  {isPro && (
                    <span className="px-2.5 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-200 text-[11px] font-bold">
                      پیشنهاد شاپیک
                    </span>
                  )}
                </div>

                <div className="mb-5 pb-5 border-b border-current/10">
                  {monthlyPrice !== null ? (
                    <>
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="text-2xl sm:text-3xl font-black">
                          {formatTomaan(monthlyPrice)}
                        </span>
                        <span className={`text-xs ${isPro ? 'text-slate-400' : 'text-slate-500'}`}>
                          / ماه
                        </span>
                      </div>
                      {selectedPrice && selectedPrice.duration_months > 1 && (
                        <p className={`mt-1.5 text-xs ${isPro ? 'text-slate-300' : 'text-slate-500'}`}>
                          پرداخت دوره {toPersianDigits(selectedPrice.duration_months)} ماهه:{' '}
                          {formatTomaan(selectedPrice.price_toman)}
                        </p>
                      )}
                      {selectedPrice && selectedPrice.duration_months !== activeDuration && (
                        <p className={`mt-1.5 text-xs ${isPro ? 'text-amber-300' : 'text-amber-700'}`}>
                          بازه انتخابی برای این پلن موجود نیست؛ قیمت دوره{' '}
                          {toPersianDigits(selectedPrice.duration_months)} ماهه نمایش داده شده.
                        </p>
                      )}
                    </>
                  ) : (
                    <span className="text-sm font-semibold text-slate-400">تماس با پشتیبانی</span>
                  )}
                </div>

                <ul className="space-y-3 text-xs sm:text-sm mb-7">
                  {dailyLimit !== undefined && monthlyLimit !== undefined && (
                    <li className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPro ? 'text-brand-300' : 'text-brand-600'}`} />
                      <span>
                        ثبت تا{' '}
                        <strong>{toGroupedPersianDigits(dailyLimit ?? 0)}</strong> فاکتور روزانه و{' '}
                        <strong>{toGroupedPersianDigits(monthlyLimit ?? 0)}</strong> فاکتور در ماه
                      </span>
                    </li>
                  )}
                  {telegramLimit !== undefined && (
                    <li className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPro ? 'text-brand-300' : 'text-brand-600'}`} />
                      <span>
                        ربات ثبت سریع تلگرام ({toGroupedPersianDigits(telegramLimit ?? 0)} حساب)
                      </span>
                    </li>
                  )}
                  <li className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPro ? 'text-brand-300' : 'text-brand-600'}`} />
                    <span>ردیاب نتیجه کمپین و تبلیغات (ROAS و CAC)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPro ? 'text-brand-300' : 'text-brand-600'}`} />
                    <span>
                      دستیار و مشاور هوشمند فارسی
                      {aiLimit !== undefined && aiLimit !== null
                        ? ` (${toGroupedPersianDigits(aiLimit)} پرسش/روز)`
                        : ''}
                    </span>
                  </li>
                  {hasScheduling && (
                    <li className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPro ? 'text-brand-300' : 'text-brand-600'}`} />
                      <span>تحلیل و پیشنهاد خودکار زمان‌بندی‌شده</span>
                    </li>
                  )}
                </ul>
              </div>

              <Link
                to="/login?mode=register"
                className={`relative z-10 w-full py-3.5 px-5 rounded-2xl font-bold text-sm text-center transition-all flex items-center justify-center gap-2 ${
                  isPro
                    ? 'bg-gradient-to-r from-brand-500 to-emerald-400 hover:from-brand-400 hover:to-emerald-300 text-slate-950 shadow-lg shadow-brand-500/25'
                    : 'bg-slate-900 hover:bg-slate-800 text-white shadow-md shadow-slate-900/10'
                }`}
              >
                <span>شروع رایگان با ۱۴ روز پرو هدیه</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Activation & Support Note */}
      <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center text-xs sm:text-sm text-slate-600">
        <a
          href="https://t.me/ShopeekApp"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-brand-700 transition-colors"
        >
          <MessageSquare className="w-4 h-4 text-brand-600 shrink-0" />
          <span>پشتیبانی و فعال‌سازی مستقیم از طریق @ShopeekApp</span>
        </a>
        <span className="hidden sm:inline text-slate-300">•</span>
        <Link
          to="/plans"
          className="font-semibold text-brand-700 hover:text-brand-800 underline underline-offset-4"
        >
          مشاهده جزئیات کامل طرح‌ها
        </Link>
      </div>
    </section>
  );
};
