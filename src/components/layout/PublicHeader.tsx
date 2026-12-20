import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LayoutDashboard, LogIn, MessageSquare, Shield, BarChart3, BookOpen, Tags, Zap } from 'lucide-react';

interface PublicHeaderProps {
  variant?: 'default' | 'landing';
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({ variant = 'default' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const location = useLocation();

  const isLanding = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (variant === 'landing') {
    return (
      <>
        <header
          className={`sticky top-0 z-50 w-full font-vazir dir-rtl transition-colors duration-200 ${
            scrolled
              ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs'
              : 'bg-slate-50/90 backdrop-blur-sm border-b border-transparent'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 shrink-0"
              onClick={() => {
                setMobileMenuOpen(false);
                if (isLanding) window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <img src="/images/logo.svg" alt="لوگو شاپیک" width={40} className="w-9 sm:w-10 h-auto" />
              <span className="font-black text-lg text-slate-900 tracking-tight">شاپیک</span>
            </Link>

            {/* Desktop Navigation — max 3 clean links */}
            <nav
              aria-label="منوی اصلی"
              className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
            >
              <a href="#how-it-works" className="hover:text-brand-700 transition-colors">
                چطور کار می‌کنه
              </a>
              <a href="#pricing" className="hover:text-brand-700 transition-colors">
                تعرفه‌ها
              </a>
              <Link to="/blog" className="hover:text-brand-700 transition-colors">
                وبلاگ
              </Link>
            </nav>

            {/* Primary CTA + Mobile Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/login?mode=register"
                className="px-3.5 sm:px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm shadow-sm shadow-brand-600/20 transition-colors whitespace-nowrap"
              >
                ورود / شروع رایگان
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="landing-mobile-menu"
                aria-label="منوی سایت"
                className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-200/70 transition-colors border border-slate-200 bg-white"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <nav
              id="landing-mobile-menu"
              aria-label="منوی موبایل"
              className="md:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg"
            >
              <div className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                <a
                  href="#how-it-works"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  چطور کار می‌کنه
                </a>
                <a
                  href="#pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  تعرفه‌ها
                </a>
                <Link
                  to="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  وبلاگ
                </Link>
              </div>
            </nav>
          )}
        </header>
      </>
    );
  }

  return (
    <>
      {/* Main Header - fixed at top */}
      <header
        className={`w-full fixed top-0 left-0 right-0 z-50 font-vazir dir-rtl transition-all duration-300 ease-in-out ${
          scrolled ? 'py-1.5 shadow-md border-b border-slate-200/80 bg-white/40 backdrop-blur-md' : 'py-3 bg-transparent border-transparent'
        } ${
          // Hide header on mobile when scrolled, keep visible on desktop
          scrolled ? 'lg:translate-y-0 -translate-y-full' : 'translate-y-0'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ease-in-out ${
            scrolled ? 'max-w-full px-4 sm:px-8 h-14' : 'max-w-7xl px-4 sm:px-6 h-16 sm:h-20'
          }`}
        >
          {/* Left side: Brand Logo */}
          <div className="flex items-center gap-6 lg:gap-8 transition-all duration-300">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0" onClick={() => {
              setMobileMenuOpen(false);
              if (isLanding) window.scrollTo({ top: 0, behavior: 'smooth' });
            }}>
              <img src="/images/logo.svg" alt="logo" className={"transition-all duration-300 ease-in-out"} width={scrolled? 50 : 80} />
              <div>
                <span className={`font-black tracking-tight text-slate-900 block leading-tight transition-all duration-300 ${
                  scrolled ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
                }`}>
                  شاپیک
                </span>
                {!scrolled && (
                  <span className="text-[10px] sm:text-xs text-brand-600 font-semibold block transition-all duration-300">
                    تحلیل هوشمند فروش
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <nav
            className={`hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 transition-all duration-300 ease-in-out ${
              scrolled
                ? 'right-40'
                : 'right-1/2 translate-x-1/2'
            } absolute`}
          >
            {isLanding ? (
              <a href="#how-it-works" className="hover:text-brand-600 transition-colors">نحوه کارکرد</a>
            ) : (
              <Link to="/#how-it-works" className="hover:text-brand-600 transition-colors">نحوه کارکرد</Link>
            )}
            <Link
              to="/plans"
              className={`transition-colors ${location.pathname === '/plans' ? 'text-brand-600 font-bold' : 'hover:text-brand-600'}`}
            >
              طرح‌ها
            </Link>
            <Link
              to="/blog"
              className={`transition-colors ${location.pathname.startsWith('/blog') ? 'text-brand-600 font-bold' : 'hover:text-brand-600'}`}
            >
              وبلاگ
            </Link>
            <Link
              to="/contact"
              className={`transition-colors ${location.pathname === '/contact' ? 'text-brand-600 font-bold' : 'hover:text-brand-600'}`}
            >
              تماس با ما
            </Link>
            <Link
              to="/legal"
              className={`transition-colors ${location.pathname.startsWith('/legal') ? 'text-brand-600 font-bold' : 'hover:text-brand-600'}`}
            >
              حریم خصوصی و شرایط
            </Link>
          </nav>

          {/* Right side: Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 transition-all duration-300">
            <Link
              to="/dashboard"
              className={`rounded-xl border border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900 font-semibold text-xs transition-all bg-white shadow-2xs flex items-center gap-1.5 ${
                scrolled ? 'px-3.5 py-2' : 'px-4 py-2.5'
              }`}
            >
              <span>ورود به داشبورد</span>
              <LayoutDashboard className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/login"
              className={`rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-brand-500/20 transition-all flex items-center gap-1.5 ${
                scrolled ? 'px-3.5 py-2' : 'px-4 py-2.5'
              }`}
            >
              <span>ورود / ثبت‌نام</span>
              <LogIn className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile/Tablet Hamburger Button - hidden when scrolled */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors border border-slate-200 ${
              scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
            }`}
            aria-label="منوی سایت"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-slate-900" /> : <Menu className="w-6 h-6 text-slate-900" />}
          </button>
        </div>
      </header>

      {/* Floating Mobile/Tablet Action Bar (hamburger + CTA) - visible only when scrolled */}
      <div
        className={`lg:hidden fixed top-3 left-4 z-50 flex items-center gap-2 dir-rtl transition-all duration-300 ${
          scrolled ? 'opacity-100 translate-y-2' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <Link
          to="/login"
          className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-brand-500/25 whitespace-nowrap"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>شروع رایگان</span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2.5 rounded-2xl bg-white/95 border border-slate-300 shadow-xl text-slate-900 backdrop-blur-md"
          aria-label="منوی شناور سایت"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-slate-900" /> : <Menu className="w-6 h-6 text-slate-900" />}
        </button>
      </div>

      {/* Spacer to prevent content from hiding behind fixed header */}
      <div className={`lg:block transition-all duration-300 ${scrolled ? 'h-14' : 'h-16 sm:h-20'}`} />

      {/* Mobile/Tablet Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer Menu Overlay */}
      {(
        <div className={`${mobileMenuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"} lg:hidden fixed inset-x-0 top-0 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-2xl z-40 p-5 ${scrolled? 'pt-4' : 'pt-24 sm:pt-28'} space-y-4 duration-200`}>
          <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-700 border-b border-slate-100 pb-4">
            {isLanding ? (
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <BarChart3 className="w-4 h-4 text-brand-600" />
                <span>نحوه کارکرد شاپیک</span>
              </a>
            ) : (
              <Link
                to="/#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <BarChart3 className="w-4 h-4 text-brand-600" />
                <span>نحوه کارکرد شاپیک</span>
              </Link>
            )}

            <Link
              to="/plans"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors ${
                location.pathname === '/plans' ? 'bg-brand-50 text-brand-600 font-bold' : 'hover:bg-slate-100'
              }`}
            >
              <Tags className="w-4 h-4 text-brand-600" />
              <span>طرح‌ها و تعرفه‌ها</span>
            </Link>

            <Link
              to="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors ${
                location.pathname.startsWith('/blog') ? 'bg-brand-50 text-brand-600 font-bold' : 'hover:bg-slate-100'
              }`}
            >
              <BookOpen className="w-4 h-4 text-brand-600" />
              <span>وبلاگ و مقالات</span>
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors ${
                location.pathname === '/contact' ? 'bg-brand-50 text-brand-600 font-bold' : 'hover:bg-slate-100'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-brand-600" />
              <span>تماس با ما و پشتیبانی</span>
            </Link>

            <Link
              to="/legal"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 p-2.5 rounded-xl transition-colors ${
                location.pathname.startsWith('/legal') ? 'bg-brand-50 text-brand-600 font-bold' : 'hover:bg-slate-100'
              }`}
            >
              <Shield className="w-4 h-4 text-brand-600" />
              <span>حریم خصوصی و شرایط</span>
            </Link>
          </nav>

          <div className="flex flex-col gap-2.5 pt-1">
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 px-4 rounded-xl border border-slate-300 text-slate-800 font-bold text-xs text-center bg-slate-50 flex items-center justify-center gap-2"
            >
              <LayoutDashboard className="w-4 h-4 text-slate-600" />
              <span>ورود به داشبورد</span>
            </Link>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 text-white font-bold text-xs shadow-md shadow-brand-500/20 text-center flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>ورود / ثبت‌نام حساب</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
