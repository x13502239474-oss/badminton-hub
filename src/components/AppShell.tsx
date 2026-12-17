import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CalendarDays,
  Home,
  Newspaper,
  Search,
  Shield,
  Tv,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const MOBILE_TABS = [
  { to: '/', label: '首页', icon: Home },
  { to: '/academy', label: '教学', icon: BookOpen },
  { to: '/equipment', label: '装备', icon: Shield },
  { to: '/schedule', label: '赛程', icon: CalendarDays },
  { to: '/news', label: '新闻', icon: Newspaper },
];

const DESKTOP_TABS = [
  { to: '/', label: '首页', icon: Home },
  { to: '/schedule', label: '赛程比分', icon: CalendarDays },
  { to: '/news', label: '羽坛新闻', icon: Newspaper },
  { to: '/academy', label: '教学中心', icon: BookOpen },
  { to: '/equipment', label: '装备数据库', icon: Shield },
  { to: '/watch', label: '赛事观看', icon: Tv },
  { to: '/profile', label: '个人中心', icon: User },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isOnline, userState } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [quickQuery, setQuickQuery] = useState('');

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  const isRouteActive = (to: string) => {
    const p = location.pathname;
    if (to === '/') return p === '/' || p === '';
    if (to === '/schedule') {
      return p.startsWith('/schedule') || p.startsWith('/match') || p.startsWith('/tournament');
    }
    return p.startsWith(to);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-slate-900">
      {/* Top Broadcast Navigation Header (iPhone Dynamic Island & Notch Safe) */}
      <header className="sticky top-0 z-40 bg-[#0B1736]/95 backdrop-blur-md text-white border-b border-white/10 pt-safe">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6">
          <div className="flex h-14 items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#165DFF] to-[#0E4AD8] shadow-md shadow-[#165DFF]/30 ring-1 ring-white/15">
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
                  <path d="M8 7L16 20L24 7" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 6L16 19L20 6" stroke="#00D68F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12.5 21.5H19.5V23.5C19.5 25.433 17.933 27 16 27C14.067 27 12.5 25.433 12.5 23.5V21.5Z" fill="#FFFFFF" />
                  <line x1="12.5" y1="22" x2="19.5" y2="22" stroke="#FF6B2C" strokeWidth="1.6" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-[15px] font-bold tracking-tight text-white">羽球学院</span>
                  <span className="hidden sm:inline-block rounded bg-[#00D68F]/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#00D68F]">
                    HUB
                  </span>
                </div>
                <p className="text-[10px] tracking-wide text-slate-300/80">Badminton Hub</p>
              </div>
            </Link>

            {/* Desktop Primary Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="主导航">
              {DESKTOP_TABS.map(({ to, label, icon: Icon }) => {
                const active = isRouteActive(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#165DFF] text-white shadow-sm'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions: Desktop Search + Mobile Search / Watch / Profile Avatar */}
            <div className="flex items-center gap-2">
              <form onSubmit={handleQuickSearch} className="hidden md:flex items-center relative">
                <Search className="pointer-events-none absolute left-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="搜课程、球拍、赛事、球员…"
                  className="h-9 w-52 xl:w-64 rounded-lg bg-white/10 pl-8 pr-7 text-xs text-white placeholder:text-slate-400 border border-white/10 focus:border-[#165DFF] focus:bg-white/15 focus:outline-none transition-all"
                />
                {quickQuery && (
                  <button
                    type="button"
                    onClick={() => setQuickQuery('')}
                    className="absolute right-2 text-slate-400 hover:text-white"
                    aria-label="清除搜索"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </form>

              <Link
                to="/search"
                className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 hover:bg-white/15"
                aria-label="全站搜索"
              >
                <Search className="h-4 w-4" />
              </Link>

              <Link
                to="/watch"
                className={`lg:hidden flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold transition-colors ${
                  location.pathname.startsWith('/watch')
                    ? 'bg-[#FF6B2C] text-white'
                    : 'bg-white/10 text-white hover:bg-white/15'
                }`}
                aria-label="赛事观看"
              >
                <Tv className="h-3.5 w-3.5" />
                <span>看球</span>
              </Link>

              <Link
                to="/profile"
                className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                  location.pathname.startsWith('/profile')
                    ? 'border-[#00D68F] bg-[#165DFF] text-white'
                    : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                }`}
                aria-label="个人中心"
                title="个人中心 / 训练记录"
              >
                <User className="h-4 w-4" />
                {userState.completedLessonIds.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#00D68F] ring-2 ring-[#0B1736]" />
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Network Offline Notice Bar */}
        {!isOnline && (
          <div className="bg-[#FF6B2C] px-4 py-1.5 text-center text-xs font-medium text-white flex items-center justify-center gap-1.5">
            <WifiOff className="h-3.5 w-3.5" />
            <span>当前处于离线模式：教学课程、装备参数与个人训练记录仍可正常浏览与记录</span>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 pb-nav-safe">
        {children}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden lg:block border-t border-slate-200 bg-white py-6 text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#0B1736]">羽球学院 Badminton Hub</span>
            <span>·</span>
            <span>中文羽毛球系统教学、装备数据库、BWF Super 300+ 赛程与羽坛新闻 PWA</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/profile?tab=data" className="text-[#165DFF] hover:underline">
              数据来源审计与合规声明
            </Link>
            <a
              href="https://bwfworldtour.bwfbadminton.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-800"
            >
              BWF World Tour 官网
            </a>
            <a
              href="https://www.badmintoncn.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-800"
            >
              中羽在线参考
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile 5-Tab Bottom Navigation Bar (iPhone Safe Area Bottom) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-lg pb-safe shadow-[0_-4px_20px_rgba(11,23,54,0.06)]"
        aria-label="底部主导航"
      >
        <div className="grid grid-cols-5 h-15">
          {MOBILE_TABS.map(({ to, label, icon: Icon }) => {
            const active = isRouteActive(to);
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  active ? 'text-[#165DFF]' : 'text-slate-500 active:text-slate-800'
                }`}
              >
                <div
                  className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                    active ? 'bg-[#165DFF]/10' : ''
                  }`}
                >
                  <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.4 : 1.9} />
                </div>
                <span className={active ? 'font-bold' : ''}>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
