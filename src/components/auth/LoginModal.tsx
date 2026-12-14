import React, { useState } from 'react';
import { Lock, X, ShieldCheck, AlertCircle } from 'lucide-react';
import { Language, AuthSession } from '../../types';
import { DEMO_ACCOUNTS } from '../../services/storageService';
import { getPortalStrings } from '../../i18n/portalStrings';
import { translations } from '../../i18n/translations';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onLoginSuccess: (session: AuthSession) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  lang,
  onLoginSuccess
}) => {
  const p = getPortalStrings(lang);
  const t = translations[lang];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const completeLogin = (acc: (typeof DEMO_ACCOUNTS)[number]) => {
    const session: AuthSession = {
      isAuthenticated: true,
      userId: acc.userId,
      nameBn: acc.nameBn,
      nameEn: acc.nameEn,
      role: acc.role,
      loginAt: new Date().toISOString()
    };
    onLoginSuccess(session);
    setErrorMsg(null);
    setEmail('');
    setPassword('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = DEMO_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password
    );
    if (!matched) {
      setErrorMsg(p.invalidCredentials);
      return;
    }
    completeLogin(matched);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col" role="dialog">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F5132] text-white shrink-0">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-300" />
            <h3 className="text-sm font-bold">{p.loginTitle}</h3>
          </div>
          <button onClick={onClose} className="p-1 text-emerald-100 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          <p className="text-xs text-slate-600 leading-relaxed">{p.loginSubtitle}</p>

          {errorMsg && (
            <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{p.emailLabel}</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="principal@tqbm-madrasah.edu.bd"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">{p.passwordLabel}</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#0F5132]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg transition-colors cursor-pointer"
            >
              {p.loginSubmitBtn}
            </button>
          </form>

          {/* Verified Role Accounts */}
          <div className="pt-3 border-t border-slate-200 space-y-2">
            <span className="text-[11px] font-semibold text-slate-500 block">{p.quickDemoAccounts}</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.userId}
                  type="button"
                  onClick={() => completeLogin(acc)}
                  className="p-2 text-left border border-slate-200 hover:border-[#0F5132] hover:bg-emerald-50/60 rounded-lg text-xs transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1 font-bold text-[#0F5132]">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t[`role_${acc.role}` as keyof typeof t] || acc.role}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 block truncate mt-0.5">
                    {lang === 'bn' ? acc.nameBn : acc.nameEn}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
