import React from 'react';
import { TrendingUp, Users, Target, Sparkle } from 'lucide-react';
import { formatTomaan, toPersianDigits } from '../../utils/persian';

const SAMPLE_AD_SPEND = 2_000_000;
const SAMPLE_BASELINE_REVENUE = 3_200_000;
const SAMPLE_POST_AD_REVENUE = 7_600_000;
const SAMPLE_LIFT_AMOUNT = SAMPLE_POST_AD_REVENUE - SAMPLE_BASELINE_REVENUE;
const SAMPLE_LIFT_PERCENT = Math.round((SAMPLE_LIFT_AMOUNT / SAMPLE_BASELINE_REVENUE) * 100);
const SAMPLE_ROAS = (SAMPLE_POST_AD_REVENUE / SAMPLE_AD_SPEND).toFixed(1).replace('.', '٫');
const SAMPLE_NEW_CUSTOMERS = 16;
const SAMPLE_CAC = Math.round(SAMPLE_AD_SPEND / SAMPLE_NEW_CUSTOMERS);

const BASELINE_BAR_HEIGHT = Math.round((SAMPLE_BASELINE_REVENUE / SAMPLE_POST_AD_REVENUE) * 100);

export const CampaignRoiMockCard: React.FC = () => {
  return (
    <div
      id="campaign-preview"
      className="relative w-full max-w-md mx-auto lg:max-w-none scroll-mt-24 group"
    >
      {/* Ambient backdrop glow */}
      <div className="absolute -inset-2 sm:-inset-3 bg-gradient-to-tr from-brand-500/15 via-indigo-500/10 to-emerald-500/15 rounded-[2rem] blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative rounded-3xl bg-white/95 backdrop-blur-sm border-2 border-slate-200/90 hover:border-brand-300 ring-4 ring-brand-50/60 shadow-2xl shadow-slate-900/10 p-4 sm:p-6 text-right transition-all duration-300 hover:shadow-brand-500/15">
      {/* Subtle accent top line */}
      <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-100">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-[10px] font-bold">
              <Sparkle className="w-2.5 h-2.5 shrink-0" />
              نمونه گزارش
            </span>
            <span className="text-[11px] text-slate-400">۴۸ ساعت بعد از استوری</span>
          </div>
          <h2 className="text-sm sm:text-base font-black text-slate-900 truncate">
            استوری بلاگر - کمپین پاییزی
          </h2>
        </div>
        <div className="shrink-0 rounded-2xl bg-gradient-to-br from-brand-50 to-emerald-50 border border-brand-200/90 px-3 py-1.5 text-center shadow-xs transition-transform duration-200 group-hover:scale-105">
          <span className="block text-[10px] font-semibold text-brand-700">نرخ بازگشت هزینه</span>
          <span className="block text-base sm:text-lg font-black text-brand-700 leading-tight">
            {toPersianDigits(SAMPLE_ROAS)}×
          </span>
        </div>
      </div>

      {/* Primary Ad Spend vs Post-Ad Revenue */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-3.5">
        <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3">
          <span className="block text-[11px] text-slate-500 mb-1">هزینه تبلیغ</span>
          <strong className="block text-sm sm:text-base font-black text-slate-900">
            {formatTomaan(SAMPLE_AD_SPEND)}
          </strong>
        </div>
        <div className="rounded-2xl bg-brand-50/70 border border-brand-200/70 p-3">
          <span className="block text-[11px] text-brand-800 mb-1">فروش بعد از تبلیغ</span>
          <strong className="block text-sm sm:text-base font-black text-brand-800">
            {formatTomaan(SAMPLE_POST_AD_REVENUE)}
          </strong>
        </div>
      </div>

      {/* 28-day Baseline Comparison */}
      <div className="rounded-2xl bg-slate-50/80 border border-slate-200/70 p-3.5 mb-3.5">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] sm:text-xs font-bold text-slate-700">
            مقایسه با میانگین ۲۸ روز قبل
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-700 bg-brand-100/70 px-2 py-0.5 rounded-full">
            <TrendingUp className="w-3 h-3 shrink-0" />
            +{toPersianDigits(SAMPLE_LIFT_PERCENT)}٪
          </span>
        </div>

        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[10px] sm:text-[11px] text-slate-500 mb-1">
              <span>میانگین روزهای عادی</span>
              <span className="font-semibold text-slate-700">{formatTomaan(SAMPLE_BASELINE_REVENUE)}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-slate-400"
                style={{ width: `${BASELINE_BAR_HEIGHT}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[10px] sm:text-[11px] text-slate-600 mb-1">
              <span className="font-semibold text-slate-800">بعد از تبلیغ بلاگر</span>
              <span className="font-bold text-brand-700">{formatTomaan(SAMPLE_POST_AD_REVENUE)}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-brand-100 overflow-hidden">
              <div className="h-full w-full rounded-full bg-gradient-to-l from-brand-500 to-accent-500" />
            </div>
          </div>
        </div>

        <p className="mt-2.5 text-[11px] text-slate-600">
          فروش اضافه نسبت به میانگین:{' '}
          <strong className="text-brand-700 font-bold">+{formatTomaan(SAMPLE_LIFT_AMOUNT)}</strong>
        </p>
      </div>

      {/* New Customers & CAC */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/70 bg-white p-2.5 sm:p-3">
          <div className="w-8 h-8 rounded-xl bg-accent-50 border border-accent-200/70 text-accent-600 flex items-center justify-center shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] sm:text-[11px] text-slate-500">مشتری جدید</span>
            <strong className="block text-xs sm:text-sm font-black text-slate-900">
              {toPersianDigits(SAMPLE_NEW_CUSTOMERS)} نفر
            </strong>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/70 bg-white p-2.5 sm:p-3 transition-all duration-200 hover:border-brand-300 hover:shadow-xs">
          <div className="w-8 h-8 rounded-xl bg-brand-50 border border-brand-200/70 text-brand-600 flex items-center justify-center shrink-0">
            <Target className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] sm:text-[11px] text-slate-500">هزینه جذب هر مشتری</span>
            <strong className="block text-xs sm:text-sm font-black text-slate-900">
              {formatTomaan(SAMPLE_CAC)}
            </strong>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};
