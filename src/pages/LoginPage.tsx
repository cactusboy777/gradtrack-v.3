import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  LogIn,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PORTAL_CREDENTIALS, UserRole } from '../data/projectStore';
import { getRoleBadgeLabel } from '../utils/formatArabic';

const ROLE_META: Record<
  UserRole,
  { subtitle: string; userName: string; codeLabel: string; icon: typeof GraduationCap }
> = {
  student: {
    subtitle: 'بيانات الطالب المسجل في فريق مشروع التخرج',
    userName: 'يوسف علي',
    codeLabel: 'كود الطالب: 20220102',
    icon: GraduationCap,
  },
  leader: {
    subtitle: 'بيانات قائد فريق نظام إدارة مواعيد العيادات الذكي',
    userName: 'منى أحمد',
    codeLabel: 'كود قائد الفريق: 20220101',
    icon: Users,
  },
  doctor: {
    subtitle: 'حساب المشرف الأكاديمي على مشاريع التخرج',
    userName: 'د. خالد السيد',
    codeLabel: 'كود المشرف: DR-01',
    icon: Award,
  },
  admin: {
    subtitle: 'حساب إدارة المنصة والأدوار والصلاحيات والفرق',
    userName: 'السوبر أدمن',
    codeLabel: 'admin@egi.edu.eg',
    icon: ShieldCheck,
  },
};

export function LoginPage({ role }: { role: UserRole }) {
  const { login, navigate } = useStore();
  const creds = PORTAL_CREDENTIALS[role];
  const meta = ROLE_META[role];
  const RoleIcon = meta.icon;

  const [identifier, setIdentifier] = useState(creds.email);
  const [password, setPassword] = useState(creds.password);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setIdentifier(PORTAL_CREDENTIALS[role].email);
    setPassword(PORTAL_CREDENTIALS[role].password);
    setErrorMsg('');
  }, [role]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setErrorMsg('يرجى إدخال البريد الجامعي أو الكود الأكاديمي.');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('يرجى إدخال كلمة المرور.');
      return;
    }
    const res = login(role, identifier);
    if (!res.ok) {
      setErrorMsg(res.error || 'تعذر تسجيل الدخول.');
      return;
    }
    setErrorMsg('');
  };

  const nextRole: UserRole =
    role === 'student'
      ? 'leader'
      : role === 'leader'
      ? 'doctor'
      : role === 'doctor'
      ? 'admin'
      : 'student';

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F6FB] px-4 py-8 text-[#14233A] dark:bg-[#0B1220] dark:text-[#E8EEF7]">
      <div className="w-full max-w-md rounded-xl border border-[#DDE4EF] bg-white p-6 shadow-sm sm:p-8 dark:border-[#24344D] dark:bg-[#131E32]">
        <div className="flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 font-semibold text-[#5D6B82] hover:text-[#1F5FAE] focus-visible:outline-2 focus-visible:outline-[#1F5FAE] dark:text-slate-300 dark:hover:text-[#60A5FA]"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>العودة إلى اختيار البوابات</span>
          </button>
          <span className="font-semibold text-[#5D6B82] dark:text-slate-400">
            العام الأكاديمي ٢٠٢٦
          </span>
        </div>

        <div className="mt-6 flex justify-center">
          <div className="rounded-xl border border-[#DDE4EF]/60 bg-white px-4 py-2">
            <img
              src="/assets/egi-logo.png"
              alt="شعار معهد الجزيرة العالي - ELgazeera Institute"
              className="h-16 w-auto object-contain sm:h-20"
            />
          </div>
        </div>

        <h1 className="mt-4 text-center text-2xl font-extrabold text-[#1F5FAE] dark:text-[#60A5FA]">
          تسجيل الدخول إلى النظام الأكاديمي
        </h1>
        <p className="mt-1 text-center text-xs text-[#5D6B82] dark:text-slate-300">
          {meta.subtitle}
        </p>

        {/* Active Portal Box */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#DDE4EF] bg-[#F3F6FB] p-3.5 dark:border-[#24344D] dark:bg-[#0F1829]">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1F5FAE] text-white">
              <RoleIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-[#5D6B82] dark:text-slate-400">البوابة المحددة</p>
              <p className="text-sm font-bold text-[#14233A] dark:text-white">
                {getRoleBadgeLabel(role)}
              </p>
              <p className="tabular-nums text-[11px] font-medium text-[#1F5FAE] dark:text-[#60A5FA]">
                {meta.userName} · {meta.codeLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/login/${nextRole}`)}
            className="shrink-0 rounded-lg border border-[#DDE4EF] bg-white px-3 py-1.5 text-xs font-semibold text-[#14233A] transition-colors hover:border-[#1F5FAE] hover:text-[#1F5FAE] focus-visible:outline-2 focus-visible:outline-[#1F5FAE] dark:border-[#24344D] dark:bg-[#131E32] dark:text-slate-200 dark:hover:border-[#60A5FA]"
          >
            تبديل
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label
              htmlFor="login-identifier"
              className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#14233A] dark:text-slate-200"
            >
              <span>البريد الجامعي أو الكود الأكاديمي *</span>
              <span className="font-code text-[11px] font-normal text-[#5D6B82] dark:text-slate-400">
                {creds.code}
              </span>
            </label>
            <div className="relative">
              <UserCheck
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D6B82]"
                aria-hidden="true"
              />
              <input
                id="login-identifier"
                type="text"
                dir="ltr"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                className="w-full rounded-xl border border-[#DDE4EF] bg-white py-2.5 pr-10 pl-3 text-left text-sm text-[#14233A] focus:border-[#1F5FAE] focus:outline-none focus:ring-2 focus:ring-[#1F5FAE]/20 dark:border-[#24344D] dark:bg-[#0F1829] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-xs font-bold text-[#14233A] dark:text-slate-200"
            >
              كلمة المرور *
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D6B82]"
                aria-hidden="true"
              />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#DDE4EF] bg-white py-2.5 pr-10 pl-10 text-left text-sm text-[#14233A] focus:border-[#1F5FAE] focus:outline-none focus:ring-2 focus:ring-[#1F5FAE]/20 dark:border-[#24344D] dark:bg-[#0F1829] dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#5D6B82] hover:text-[#14233A] focus-visible:outline-2 focus-visible:outline-[#1F5FAE] dark:text-slate-400 dark:hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="rounded-xl border border-[#C8372D]/30 bg-[#C8372D]/10 px-3 py-2 text-xs font-bold text-[#C8372D] dark:text-red-300"
            >
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-center gap-2 rounded-xl bg-[#1F5FAE]/6 px-3 py-2 text-xs font-medium text-[#1F5FAE] dark:bg-[#1F5FAE]/15 dark:text-[#60A5FA]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>دخول تجريبي مُعبأ مسبقاً بحساب معهد الجزيرة العالي</span>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F5FAE] px-4 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#184c8e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5FAE]"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>تسجيل الدخول إلى المنصة</span>
          </button>
        </form>
      </div>
    </div>
  );
}
